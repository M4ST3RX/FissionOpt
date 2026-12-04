(function(root, factory) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = factory();
  } else {
    root.NeotericEngine = factory();
  }
})(typeof self !== 'undefined' ? self : globalThis, function() {
  const TILE_AIR = 0;
  const TILE_FUEL = 1;
  const TILE_MOD_GRAPHITE = 2;
  const TILE_MOD_BERYLLIUM = 3;
  const TILE_IRRADIATOR = 4;
  const TILE_PILE_IRRADIATOR = 5;
  const TILE_HEAT_SINK_BASE = 10;

  const DIRS = [
    [1, 0, 0], [-1, 0, 0],
    [0, 1, 0], [0, -1, 0],
    [0, 0, 1], [0, 0, -1]
  ];
  const CORNER_DIRS = [5, 0, 4, 1];

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function() {
      a += 0x6D2B79F5;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createEngine(config) {
    const heatSinks = config.heatSinks.map((sink, index) => ({
      index,
      key: sink.key,
      block: sink.block,
      heat: sink.heat,
      active: sink.active,
      rules: sink.rules.slice()
    }));

    const tileDefs = [
      { key: 'air', label: 'Air', short: '..', block: null, kind: 'air' },
      { key: 'fuel_cell', label: 'Fuel Cell', short: 'FC', block: 'nuclearcraft:fission_reactor_solid_fuel_cell', kind: 'fuel' },
      { key: 'graphite', label: 'Graphite Moderator', short: 'Gr', block: 'nuclearcraft:graphite_block', kind: 'moderator' },
      { key: 'beryllium', label: 'Beryllium Moderator', short: 'Be', block: 'nuclearcraft:beryllium_block', kind: 'moderator' },
      { key: 'irradiator', label: 'Irradiation Chamber', short: 'Ir', block: 'nuclearcraft:fission_reactor_irradiation_chamber', kind: 'irradiator' },
      { key: 'pile_irradiator', label: 'Pile-Driver Irradiation Chamber', short: 'PI', block: 'nuclearcraft:fission_reactor_pile-driver_irradiation_chamber', kind: 'irradiator' }
    ];
    while (tileDefs.length < TILE_HEAT_SINK_BASE) {
      tileDefs.push({ key: 'reserved' + tileDefs.length, label: 'Reserved', short: '??', block: null, kind: 'reserved' });
    }
    for (const sink of heatSinks) {
      tileDefs.push({
        key: sink.key,
        label: titleCase(sink.key.replace(/^active_/, 'active ')) + ' Heat Sink',
        short: shortName(sink.key),
        block: sink.block,
        kind: 'heat_sink',
        heat: sink.heat,
        active: sink.active,
        heatSinkIndex: sink.index
      });
    }

    const tileCount = tileDefs.length;
    const isModeratorTile = new Uint8Array(tileCount);
    isModeratorTile[TILE_MOD_GRAPHITE] = 1;
    isModeratorTile[TILE_MOD_BERYLLIUM] = 1;
    const heatSinkIndexByTile = new Int16Array(tileCount).fill(-1);
    for (const sink of heatSinks) heatSinkIndexByTile[TILE_HEAT_SINK_BASE + sink.index] = sink.index;

    const sinkIndexByKey = new Map();
    const activeSinkIndexByPassiveKey = new Map();
    heatSinks.forEach((sink, index) => sinkIndexByKey.set(sink.key, index));
    for (const sink of heatSinks) {
      if (sink.active) activeSinkIndexByPassiveKey.set(sink.key.replace(/^active_/, ''), sink.index);
    }

    function parseRule(raw) {
      const match = raw.match(/[=<>^\-]/);
      const op = match ? match[0] : '>';
      const targetPart = match ? raw.slice(0, match.index) : raw;
      const last = raw.charCodeAt(raw.length - 1);
      const count = last >= 48 && last <= 57 ? Math.max(1, last - 48) : 1;
      const byTile = new Uint8Array(tileCount);
      let casing = false;
      for (const originalTarget of targetPart.split('|')) {
        let target = originalTarget.trim();
        if (!target) continue;
        if (target.startsWith('#')) {
          const tag = target.slice(1);
          if (tag === 'nuclearcraft:moderators') {
            byTile[TILE_MOD_GRAPHITE] = 1;
            byTile[TILE_MOD_BERYLLIUM] = 1;
          } else if (tag === 'nuclearcraft:fission_reactor_casing') {
            casing = true;
          }
          continue;
        }
        if (target.includes(':')) target = target.slice(target.indexOf(':') + 1);
        if (target === 'fission_reactor_solid_fuel_cell') {
          byTile[TILE_FUEL] = 1;
        } else if (target === 'fission_reactor_irradiation_chamber') {
          byTile[TILE_IRRADIATOR] = 1;
        } else if (target.endsWith('_heat_sink')) {
          const key = target.slice(0, -'_heat_sink'.length);
          if (sinkIndexByKey.has(key)) byTile[TILE_HEAT_SINK_BASE + sinkIndexByKey.get(key)] = 1;
          if (config.fission.activeHeatsinkPrime && activeSinkIndexByPassiveKey.has(key)) {
            byTile[TILE_HEAT_SINK_BASE + activeSinkIndexByPassiveKey.get(key)] = 1;
          }
        }
      }
      return {
        raw,
        op,
        count,
        byTile,
        casing,
        exemptFromConnection: raw.includes('casing')
      };
    }

    for (const sink of heatSinks) {
      sink.parsedRules = sink.rules.map(parseRule);
    }

    function heatSinkDependencyNames(raw) {
      const match = raw.match(/[=<>^\-]/);
      const targetPart = match ? raw.slice(0, match.index) : raw;
      const result = [];
      for (let target of targetPart.split('|')) {
        target = target.trim();
        if (target.startsWith('#')) continue;
        if (target.includes(':')) target = target.slice(target.indexOf(':') + 1);
        if (target.endsWith('_heat_sink')) result.push(target.slice(0, -'_heat_sink'.length));
      }
      return result;
    }

    function buildSchedule() {
      const keys = heatSinks.map(s => s.key);
      const keySet = new Set(keys);
      const deps = new Map(keys.map(k => [k, new Set()]));
      for (const sink of heatSinks) {
        for (const raw of sink.rules) {
          for (const dep of heatSinkDependencyNames(raw)) {
            if (keySet.has(dep) && dep !== sink.key) deps.get(sink.key).add(dep);
            if (config.fission.activeHeatsinkPrime) {
              const activeDep = 'active_' + dep;
              if (!dep.startsWith('active_') && keySet.has(activeDep) && activeDep !== sink.key) deps.get(sink.key).add(activeDep);
            }
          }
        }
      }
      const dependents = new Map(keys.map(k => [k, []]));
      const indegree = new Map(keys.map(k => [k, deps.get(k).size]));
      for (const [key, set] of deps) {
        for (const dep of set) dependents.get(dep).push(key);
      }
      const queue = keys.filter(k => indegree.get(k) === 0);
      const ordered = [];
      for (let qi = 0; qi < queue.length; ++qi) {
        const key = queue[qi];
        ordered.push(key);
        for (const dependent of dependents.get(key)) {
          indegree.set(dependent, indegree.get(dependent) - 1);
          if (indegree.get(dependent) === 0) queue.push(dependent);
        }
      }
      if (ordered.length < keys.length) {
        const remaining = keys.filter(k => !ordered.includes(k));
        ordered.push(...remaining, ...remaining);
      }
      return ordered.map(k => sinkIndexByKey.get(k));
    }

    const heatSinkSchedule = buildSchedule();

    const geometryCache = new Map();
    function getGeometry(sx, sy, sz) {
      const cacheKey = sx + 'x' + sy + 'x' + sz;
      if (geometryCache.has(cacheKey)) return geometryCache.get(cacheKey);
      const n = sx * sy * sz;
      const xs = new Int16Array(n);
      const ys = new Int16Array(n);
      const zs = new Int16Array(n);
      const neighbors = new Int32Array(n * 6);
      const lines = new Int32Array(n * 6 * 5);
      const connectionNeighbors = new Int32Array(n * 6);
      const connectionInnerIndex = new Int32Array(n * 6);
      const paddedIndex = new Int32Array(n);
      neighbors.fill(-1);
      lines.fill(-1);
      connectionNeighbors.fill(-1);
      connectionInnerIndex.fill(-1);
      const indexOf = (x, y, z) => (z * sy + y) * sx + x;
      const px = sx + 2;
      const py = sy + 2;
      const pz = sz + 2;
      const paddedIndexOf = (x, y, z) => (z * py + y) * px + x;
      const paddedSize = px * py * pz;
      for (let z = 0; z < sz; ++z) {
        for (let y = 0; y < sy; ++y) {
          for (let x = 0; x < sx; ++x) {
            const index = indexOf(x, y, z);
            xs[index] = x;
            ys[index] = y;
            zs[index] = z;
            paddedIndex[index] = paddedIndexOf(x + 1, y + 1, z + 1);
            for (let d = 0; d < 6; ++d) {
              const dir = DIRS[d];
              const cx = x + dir[0];
              const cy = y + dir[1];
              const cz = z + dir[2];
              connectionNeighbors[index * 6 + d] = paddedIndexOf(cx + 1, cy + 1, cz + 1);
              if (cx >= 0 && cx < sx && cy >= 0 && cy < sy && cz >= 0 && cz < sz) {
                connectionInnerIndex[index * 6 + d] = indexOf(cx, cy, cz);
              }
              for (let dist = 1; dist <= 5; ++dist) {
                const nx = x + dir[0] * dist;
                const ny = y + dir[1] * dist;
                const nz = z + dir[2] * dist;
                if (nx >= 0 && nx < sx && ny >= 0 && ny < sy && nz >= 0 && nz < sz) {
                  const ni = indexOf(nx, ny, nz);
                  lines[(index * 6 + d) * 5 + dist - 1] = ni;
                  if (dist === 1) neighbors[index * 6 + d] = ni;
                }
              }
            }
          }
        }
      }
      const geometry = {
        sx, sy, sz, n, xs, ys, zs, neighbors, lines,
        connectionNeighbors, connectionInnerIndex, paddedIndex,
        direct: new Uint8Array(paddedSize),
        second: new Uint8Array(paddedSize),
        activeModerators: new Uint8Array(n),
        validHeatSinks: new Uint8Array(n),
        sinkPositions: heatSinks.map(() => [])
      };
      geometryCache.set(cacheKey, geometry);
      return geometry;
    }

    function evaluate(state, dims, fuel, includeDetails) {
      const geometry = getGeometry(dims.x, dims.y, dims.z);
      const n = geometry.n;
      const neighbors = geometry.neighbors;
      const lines = geometry.lines;
      const connectionNeighbors = geometry.connectionNeighbors;
      const connectionInnerIndex = geometry.connectionInnerIndex;
      const paddedIndex = geometry.paddedIndex;
      const direct = geometry.direct;
      const second = geometry.second;
      const activeModerators = geometry.activeModerators;
      const validHeatSinks = geometry.validHeatSinks;
      const sinkPositions = geometry.sinkPositions;
      direct.fill(0);
      second.fill(0);
      activeModerators.fill(0);
      validHeatSinks.fill(0);
      for (const positions of sinkPositions) positions.length = 0;

      const fuelPositions = [];
      const irradiatorPositions = [];
      let fuelCells = 0;

      function addDirect(pos) {
        direct[paddedIndex[pos]] = 1;
        const base = pos * 6;
        for (let d = 0; d < 6; ++d) {
          direct[connectionNeighbors[base + d]] = 1;
        }
      }

      function addSecond(pos) {
        second[paddedIndex[pos]] = 1;
        const base = pos * 6;
        for (let d = 0; d < 6; ++d) {
          second[connectionNeighbors[base + d]] = 1;
        }
      }

      for (let pos = 0; pos < n; ++pos) {
        const tile = state[pos];
        if (tile === TILE_FUEL) {
          fuelPositions.push(pos);
          ++fuelCells;
          addDirect(pos);
        } else if (tile === TILE_IRRADIATOR || tile === TILE_PILE_IRRADIATOR) {
          irradiatorPositions.push(pos);
        } else {
          const sinkIndex = heatSinkIndexByTile[tile];
          if (sinkIndex >= 0) sinkPositions[sinkIndex].push(pos);
        }
      }

      let cellsHeatMult = 0;
      let cellsEnergyMult = 0;
      let moderatorsHeatMult = 0;
      let moderatorsEnergyMult = 0;
      let activeModeratorCount = 0;
      let totalLinkedCellPairs = 0;

      for (const pos of fuelPositions) {
        let extra = 0;
        for (let d = 0; d < 6; ++d) {
          for (let dist = 1; dist <= 4; ++dist) {
            const p = lines[(pos * 6 + d) * 5 + dist - 1];
            if (p < 0) break;
            const tile = state[p];
            if (tile === TILE_FUEL) {
              ++extra;
              break;
            }
            if (isModeratorTile[tile]) {
              const q = lines[(pos * 6 + d) * 5 + dist];
              if (q >= 0 && state[q] === TILE_FUEL) {
                ++extra;
                break;
              }
            } else {
              break;
            }
          }
        }
        totalLinkedCellPairs += extra;
        cellsHeatMult += (extra + 1) * (extra + 2) / 2;
        cellsEnergyMult += extra + 1;
        let moderatorFaces = 0;
        const base = pos * 6;
        for (let d = 0; d < 6; ++d) {
          const np = neighbors[base + d];
          if (np >= 0 && isModeratorTile[state[np]]) {
            if (!activeModerators[np]) {
              activeModerators[np] = 1;
              ++activeModeratorCount;
              addDirect(np);
            }
            ++moderatorFaces;
          }
        }
        moderatorsHeatMult += moderatorFaces * (extra + 1) * (config.fission.moderatorHeatMultiplier / 100);
        moderatorsEnergyMult += moderatorFaces * (extra + 1) * (config.fission.moderatorFeMultiplier / 100);
      }

      let irradiationLines = 0;
      let effectiveIrradiation = 0;
      let validIrradiators = 0;
      let invalidIrradiators = 0;
      const invalidIrradiatorPositions = [];
      for (const pos of irradiatorPositions) {
        let valid = false;
        for (let d = 0; d < 6; ++d) {
          const moderatorPos = lines[(pos * 6 + d) * 5];
          const fuelPos = lines[(pos * 6 + d) * 5 + 1];
          if (moderatorPos >= 0 && fuelPos >= 0 && isModeratorTile[state[moderatorPos]] && state[fuelPos] === TILE_FUEL) {
            ++irradiationLines;
            effectiveIrradiation += state[pos] === TILE_PILE_IRRADIATOR ? 5 : 1;
            valid = true;
          }
        }
        if (valid) ++validIrradiators;
        else {
          ++invalidIrradiators;
          invalidIrradiatorPositions.push(pos);
        }
      }

      function basicMatch(rule, pos) {
        if (pos < 0) return rule.casing;
        return !!rule.byTile[state[pos]];
      }

      function validateFuelCellConnection(pos) {
        const base = pos * 6;
        for (let d = 0; d < 6; ++d) {
          const connectedPos = connectionNeighbors[base + d];
          const inner = connectionInnerIndex[base + d];
          if (direct[connectedPos]) return true;
          if (second[connectedPos] && (inner < 0 || state[inner] !== TILE_AIR)) return true;
          if (inner >= 0 && state[inner] === TILE_FUEL) return true;
        }
        return false;
      }

      function validatePlacement(rule, pos) {
        if (pos < 0) return rule.casing;
        const tile = state[pos];
        if (!rule.byTile[tile]) return false;
        const sinkIndex = heatSinkIndexByTile[tile];
        if (sinkIndex >= 0 && !validHeatSinks[pos]) return false;
        if (isModeratorTile[tile] && !activeModerators[pos]) return false;
        return rule.exemptFromConnection || validateFuelCellConnection(pos);
      }

      function countMatching(rule, pos) {
        let count = 0;
        const base = pos * 6;
        for (let d = 0; d < 6; ++d) {
          if (validatePlacement(rule, neighbors[base + d])) ++count;
        }
        return count;
      }

      function isBetween(rule, pos) {
        const base = pos * 6;
        for (let d = 0; d < 6; ++d) {
          if (validatePlacement(rule, neighbors[base + d]) && validatePlacement(rule, neighbors[base + (d ^ 1)])) return true;
        }
        return false;
      }

      function inCorner(rule, pos) {
        const base = pos * 6;
        let initial = basicMatch(rule, neighbors[base + 2]) ? 1 : 0;
        initial = basicMatch(rule, neighbors[base + 3]) ? 1 : initial;
        const matches = [0, 0, 0, 0];
        for (let i = 0; i < 4; ++i) {
          const d = CORNER_DIRS[i];
          if (validatePlacement(rule, neighbors[base + d])) {
            if (1 + initial >= rule.count) return true;
            matches[i] = 1;
          }
        }
        for (let i = 0; i < 4; ++i) {
          const next = i + 1 > 3 ? 0 : i + 1;
          if (matches[i] + matches[next] + initial >= rule.count) return true;
        }
        return false;
      }

      function heatSinkValid(sink, pos) {
        for (const rule of sink.parsedRules) {
          let valid;
          if (rule.op === '>') valid = countMatching(rule, pos) >= rule.count;
          else if (rule.op === '<') valid = countMatching(rule, pos) < rule.count;
          else if (rule.op === '=') valid = countMatching(rule, pos) === rule.count;
          else if (rule.op === '-') valid = isBetween(rule, pos);
          else if (rule.op === '^') valid = inCorner(rule, pos);
          else valid = false;
          if (!valid) return false;
        }
        return sink.parsedRules.length > 0;
      }

      let validHeatSinkCount = 0;
      let invalidHeatSinkCount = 0;
      let cooling = 0;
      const coolantPerTick = {};
      const invalidHeatSinkPositions = [];
      const validHeatSinkPositions = [];

      for (const sinkIndex of heatSinkSchedule) {
        const sink = heatSinks[sinkIndex];
        for (const pos of sinkPositions[sinkIndex]) {
          if (heatSinkValid(sink, pos)) {
            validHeatSinks[pos] = 1;
            ++validHeatSinkCount;
            validHeatSinkPositions.push(pos);
            cooling += sink.heat;
            addSecond(pos);
            if (sink.active) {
              const coolant = sink.key.replace(/^active_/, '');
              coolantPerTick[coolant] = (coolantPerTick[coolant] || 0) + config.fission.activeHeatsinkCoolantPerTick;
            }
          } else {
            ++invalidHeatSinkCount;
            invalidHeatSinkPositions.push(pos);
          }
        }
      }

      const irradiationHeat = irradiationLines * 15;
      const heat = fuel.heat * (cellsHeatMult + moderatorsHeatMult) + irradiationHeat;
      const netHeat = heat - cooling;
      const outerVolume = Math.max(1, (dims.x + 2) * (dims.y + 2) * (dims.z + 2));
      const heatCapacityMultiplier = Math.max(1, Math.round(Math.log(outerVolume) * 10) / 10 - 1);
      const maxHeat = config.fission.heatCapacity * heatCapacityMultiplier;
      let heatRatioMultiplier = 0;
      if (heat > 0) {
        const ratio = heat / Math.max(1, cooling);
        heatRatioMultiplier = Math.log10(ratio) / (1 + Math.exp(ratio * config.fission.heatMultiplier)) + 1;
        heatRatioMultiplier = Math.round(heatRatioMultiplier * 100) / 100;
      }
      const collectedHeatMultiplier = Math.min(
        config.fission.heatMultiplierCap,
        Math.pow(1 / 8, 5) + 0.9999694824
      );
      const generationHeatMultiplier = heatRatioMultiplier + collectedHeatMultiplier - 1;
      const powerBase = fuel.energy * (cellsEnergyMult + moderatorsEnergyMult) *
        config.fission.feGenerationMultiplier / 10 *
        config.fission.energyGenerationMultiplier;
      const energy = Math.max(0, powerBase * generationHeatMultiplier);
      const peakCollectedHeatMultiplier = Math.min(
        config.fission.heatMultiplierCap,
        Math.pow(1.125, 5) + 0.9999694824
      );
      const averageCollectedHeatMultiplier = Math.min(
        config.fission.heatMultiplierCap,
        0.9999694824 + (Math.pow(1.125, 6) - Math.pow(0.125, 6)) / 6
      );
      const burstPeakEnergy = Math.max(0, powerBase * (heatRatioMultiplier + peakCollectedHeatMultiplier - 1));
      const burstAverageEnergy = Math.max(0, powerBase * (heatRatioMultiplier + averageCollectedHeatMultiplier - 1));
      const processPerTick = fuelCells * generationHeatMultiplier;
      const burstAverageProcessPerTick = fuelCells * (heatRatioMultiplier + averageCollectedHeatMultiplier - 1);
      const burstPeakProcessPerTick = fuelCells * (heatRatioMultiplier + peakCollectedHeatMultiplier - 1);
      const depletionTicks = Math.max(1, fuel.depletion * (config.fission.fuelDepletionMultiplier || 1) * 20);
      const fuelUsePerHour = processPerTick > 0 ? processPerTick / depletionTicks * 72000 : 0;
      const burstAverageFuelUsePerHour = burstAverageProcessPerTick > 0 ? burstAverageProcessPerTick / depletionTicks * 72000 : 0;
      const burstPeakFuelUsePerHour = burstPeakProcessPerTick > 0 ? burstPeakProcessPerTick / depletionTicks * 72000 : 0;
      const energyPerRod = processPerTick > 0 ? energy * depletionTicks / processPerTick : 0;
      const meltdownTicks = netHeat > 0 ? maxHeat / netHeat : Infinity;
      const cooldownTicks = cooling > 0 ? maxHeat / cooling : Infinity;
      const burstTotalEnergy = Number.isFinite(meltdownTicks) ? burstAverageEnergy * meltdownTicks : 0;
      const cycleAverageEnergy = Number.isFinite(meltdownTicks) && Number.isFinite(cooldownTicks) ?
        burstTotalEnergy / (meltdownTicks + cooldownTicks) : 0;
      const multiplierPerCell = fuelCells > 0 ? (cellsEnergyMult + moderatorsEnergyMult) / fuelCells : 0;
      const heatPerCell = fuelCells > 0 ? (cellsHeatMult + moderatorsHeatMult) / fuelCells : 0;

      const result = {
        fuelCells,
        activeModerators: activeModeratorCount,
        linkedCellFaces: totalLinkedCellPairs,
        cellsHeatMult,
        cellsEnergyMult,
        moderatorsHeatMult,
        moderatorsEnergyMult,
        irradiationLines,
        effectiveIrradiation,
        validIrradiators,
        invalidIrradiators,
        validHeatSinks: validHeatSinkCount,
        invalidHeatSinks: invalidHeatSinkCount,
        cooling,
        coolantPerTick,
        heat,
        netHeat,
        maxHeat,
        heatMultiplier: heatRatioMultiplier,
        collectedHeatMultiplier,
        generationHeatMultiplier,
        energy,
        burstPeakEnergy,
        burstAverageEnergy,
        burstTotalEnergy,
        cycleAverageEnergy,
        processPerTick,
        burstAverageProcessPerTick,
        burstPeakProcessPerTick,
        depletionTicks,
        fuelUsePerHour,
        burstAverageFuelUsePerHour,
        burstPeakFuelUsePerHour,
        energyPerRod,
        multiplierPerCell,
        heatPerCell,
        heatNeutral: netHeat <= 1e-9 && fuelCells > 0,
        meltdownSeconds: netHeat > 0 ? meltdownTicks / 20 : Infinity,
        cooldownSeconds: cooling > 0 ? cooldownTicks / 20 : Infinity
      };
      if (includeDetails) {
        result.invalidHeatSinkPositions = invalidHeatSinkPositions;
        result.validHeatSinkPositions = validHeatSinkPositions;
        result.invalidIrradiatorPositions = invalidIrradiatorPositions;
      }
      return result;
    }

    function objectiveValue(metrics, goal, n, fuel) {
      if (goal === 'efficiency') {
        const depletionTicks = Math.max(1, fuel.depletion * (config.fission.fuelDepletionMultiplier || 1) * 20);
        return metrics.energyPerRod / Math.max(1, fuel.energy * depletionTicks * 14);
      }
      if (goal === 'fueluse') {
        return metrics.processPerTick / Math.max(1, n);
      }
      if (goal === 'irradiation') {
        return metrics.effectiveIrradiation / Math.max(1, n * 5);
      }
      if (goal === 'burst') {
        return Math.sqrt(Math.max(0, metrics.cycleAverageEnergy * metrics.burstAverageEnergy)) / Math.max(1, fuel.energy * n * 14 * 1.5);
      }
      return metrics.energy / Math.max(1, fuel.energy * n * 14);
    }

    function scoreMetrics(metrics, goal, n, fuel) {
      let score = objectiveValue(metrics, goal, n, fuel) * 10;
      if (metrics.fuelCells === 0) score -= 10;
      if (goal === 'burst') {
        if (metrics.netHeat <= 1e-9) score -= 8;
        else score += 0.5;
        if (metrics.cooling <= 0) score -= 4;
      } else if (metrics.netHeat > 1e-9) {
        score -= 12 + 5 * Math.min(1, metrics.netHeat / Math.max(1, metrics.heat));
      } else {
        score += 1;
      }
      score -= 0.15 * metrics.invalidHeatSinks;
      score -= 0.1 * metrics.invalidIrradiators;
      return score;
    }

    function buildGroups(geometry, symX, symY, symZ) {
      const groupOf = new Int32Array(geometry.n);
      const groupKeys = new Map();
      const orbits = [];
      for (let pos = 0; pos < geometry.n; ++pos) {
        const x = geometry.xs[pos];
        const y = geometry.ys[pos];
        const z = geometry.zs[pos];
        const cx = symX ? Math.min(x, geometry.sx - 1 - x) : x;
        const cy = symY ? Math.min(y, geometry.sy - 1 - y) : y;
        const cz = symZ ? Math.min(z, geometry.sz - 1 - z) : z;
        const key = cx + ',' + cy + ',' + cz;
        let group = groupKeys.get(key);
        if (group === undefined) {
          group = orbits.length;
          groupKeys.set(key, group);
          orbits.push([]);
        }
        groupOf[pos] = group;
        orbits[group].push(pos);
      }
      return { groupOf, orbits };
    }

    function createOptimizer(settings) {
      const sx = settings.sizeX;
      const sy = settings.sizeY;
      const sz = settings.sizeZ;
      const geometry = getGeometry(sx, sy, sz);
      const n = geometry.n;
      const fuel = settings.fuel;
      const rng = mulberry32(settings.seed || 0xC0FFEE);
      const groups = buildGroups(geometry, !!settings.symX, !!settings.symY, !!settings.symZ);
      const groupCount = groups.orbits.length;
      const maxCounts = new Array(tileCount).fill(Infinity);
      for (const def of tileDefs) {
        if (settings.limits && Number.isFinite(settings.limits[def.key])) maxCounts[tileDefs.indexOf(def)] = settings.limits[def.key];
      }
      const weights = new Array(tileCount).fill(0);
      weights[TILE_AIR] = 0.18;
      weights[TILE_FUEL] = settings.goal === 'irradiation' ? 0.13 : 0.11;
      weights[TILE_MOD_GRAPHITE] = 0.13;
      weights[TILE_MOD_BERYLLIUM] = 0.13;
      weights[TILE_IRRADIATOR] = settings.goal === 'irradiation' ? 0.06 : 0.012;
      weights[TILE_PILE_IRRADIATOR] = settings.goal === 'irradiation' ? 0.025 : 0.006;
      for (const sink of heatSinks) {
        weights[TILE_HEAT_SINK_BASE + sink.index] = sink.active ? 0.006 : 0.014;
      }

      const state = new Uint8Array(n);
      const counts = new Array(tileCount).fill(0);
      let currentMetrics = null;
      let currentScore = -Infinity;
      let best = null;
      let iteration = 0;
      let restarts = 0;
      let stagnation = 0;
      let diversifications = 0;
      let temperature = 0.08;

      function chooseTile(countsArray, orbitSize) {
        let total = 0;
        for (let tile = 0; tile < tileCount; ++tile) {
          if (weights[tile] > 0 && countsArray[tile] + orbitSize <= maxCounts[tile]) total += weights[tile];
        }
        if (total <= 0) return TILE_AIR;
        let pick = rng() * total;
        for (let tile = 0; tile < tileCount; ++tile) {
          if (weights[tile] > 0 && countsArray[tile] + orbitSize <= maxCounts[tile]) {
            pick -= weights[tile];
            if (pick <= 0) return tile;
          }
        }
        return TILE_AIR;
      }

      function setGroupTileExact(group, tile) {
        const orbit = groups.orbits[group];
        const oldTile = state[orbit[0]];
        if (oldTile === tile) return true;
        if (counts[tile] + orbit.length > maxCounts[tile]) return false;
        counts[oldTile] -= orbit.length;
        counts[tile] += orbit.length;
        for (const pos of orbit) state[pos] = tile;
        return true;
      }

      function swapGroups(groupA, groupB) {
        if (groupA === groupB) return;
        const orbitA = groups.orbits[groupA];
        const orbitB = groups.orbits[groupB];
        const tileA = state[orbitA[0]];
        const tileB = state[orbitB[0]];
        if (tileA === tileB) return;
        counts[tileA] += orbitB.length - orbitA.length;
        counts[tileB] += orbitA.length - orbitB.length;
        for (const pos of orbitA) state[pos] = tileB;
        for (const pos of orbitB) state[pos] = tileA;
      }

      function evaluateCurrent() {
        currentMetrics = evaluate(state, { x: sx, y: sy, z: sz }, fuel, false);
        currentScore = scoreMetrics(currentMetrics, settings.goal, n, fuel);
      }

      function considerBest() {
        if (!best || currentScore > best.score) {
          best = {
            state: state.slice(),
            metrics: currentMetrics,
            score: currentScore,
            iteration,
            counts: counts.slice()
          };
          stagnation = 0;
          return true;
        }
        return false;
      }

      function randomize() {
        state.fill(TILE_AIR);
        counts.fill(0);
        for (let group = 0; group < groupCount; ++group) {
          const orbitSize = groups.orbits[group].length;
          const tile = chooseTile(counts, orbitSize);
          counts[tile] += orbitSize;
          for (const pos of groups.orbits[group]) state[pos] = tile;
        }
        if (counts[TILE_FUEL] === 0) {
          const candidates = [];
          for (let group = 0; group < groupCount; ++group) {
            if (groups.orbits[group].length <= maxCounts[TILE_FUEL]) candidates.push(group);
          }
          if (candidates.length) {
            const group = candidates[Math.floor(rng() * candidates.length)];
            const orbit = groups.orbits[group];
            counts[state[orbit[0]]] -= orbit.length;
            counts[TILE_FUEL] += orbit.length;
            for (const pos of orbit) state[pos] = TILE_FUEL;
          }
        }
        evaluateCurrent();
        considerBest();
      }

      function copyBestIntoCurrent() {
        if (!best) return;
        state.set(best.state);
        counts.fill(0);
        for (let pos = 0; pos < n; ++pos) ++counts[state[pos]];
      }

      function perturb() {
        copyBestIntoCurrent();
        const mutations = 4 + Math.floor(rng() * 10);
        for (let i = 0; i < mutations; ++i) {
          const group = Math.floor(rng() * groupCount);
          const tile = chooseTile(counts, groups.orbits[group].length);
          setGroupTileExact(group, tile);
        }
        evaluateCurrent();
        temperature = 0.045;
      }

      function diversify() {
        ++diversifications;
        if (diversifications % 4 === 0) {
          ++restarts;
          temperature = 0.08;
          randomize();
        } else {
          perturb();
        }
        stagnation = 0;
      }

      function step(iterations) {
        let improved = false;
        for (let k = 0; k < iterations; ++k) {
          ++iteration;
          ++stagnation;
          const useSwap = rng() < 0.16;
          if (useSwap) {
            const groupA = Math.floor(rng() * groupCount);
            const groupB = Math.floor(rng() * groupCount);
            if (groupA === groupB) continue;
            const tileA = state[groups.orbits[groupA][0]];
            const tileB = state[groups.orbits[groupB][0]];
            if (tileA === tileB) continue;
            swapGroups(groupA, groupB);
            if (counts[tileA] > maxCounts[tileA] || counts[tileB] > maxCounts[tileB]) {
              swapGroups(groupA, groupB);
              continue;
            }
            const candidateMetrics = evaluate(state, { x: sx, y: sy, z: sz }, fuel, false);
            const candidateScore = scoreMetrics(candidateMetrics, settings.goal, n, fuel);
            const delta = candidateScore - currentScore;
            if (delta >= 0 || rng() < Math.exp(delta / temperature)) {
              currentMetrics = candidateMetrics;
              currentScore = candidateScore;
              if (considerBest()) improved = true;
            } else {
              swapGroups(groupA, groupB);
            }
          } else {
            const group = Math.floor(rng() * groupCount);
            const orbit = groups.orbits[group];
            const oldTile = state[orbit[0]];
            const newTile = chooseTile(counts, orbit.length);
            if (newTile === oldTile) continue;
            if (!setGroupTileExact(group, newTile)) continue;
            const candidateMetrics = evaluate(state, { x: sx, y: sy, z: sz }, fuel, false);
            const candidateScore = scoreMetrics(candidateMetrics, settings.goal, n, fuel);
            const delta = candidateScore - currentScore;
            if (delta >= 0 || rng() < Math.exp(delta / temperature)) {
              currentMetrics = candidateMetrics;
              currentScore = candidateScore;
              if (considerBest()) improved = true;
            } else {
              setGroupTileExact(group, oldTile);
            }
          }
          temperature = Math.max(0.0035, temperature * 0.9997);
          if (stagnation > 14000) {
            diversify();
          }
        }
        return improved;
      }

      randomize();

      return {
        step,
        stepInteractive() {
          const iterations = Math.max(40, Math.min(900, Math.floor(45000 / Math.max(1, n))));
          return step(iterations);
        },
        getBest() {
          return best;
        },
        getCurrent() {
          return { state, metrics: currentMetrics, score: currentScore, counts };
        },
        getIteration() {
          return iteration;
        },
        getRestarts() {
          return restarts;
        },
        getGeometry() {
          return geometry;
        },
        getGroups() {
          return groups;
        },
        restart() {
          ++restarts;
          temperature = 0.08;
          stagnation = 0;
          randomize();
        }
      };
    }

    return {
      config,
      tileDefs,
      heatSinks,
      heatSinkSchedule,
      TILE: {
        AIR: TILE_AIR,
        FUEL: TILE_FUEL,
        MOD_GRAPHITE: TILE_MOD_GRAPHITE,
        MOD_BERYLLIUM: TILE_MOD_BERYLLIUM,
        IRRADIATOR: TILE_IRRADIATOR,
        PILE_IRRADIATOR: TILE_PILE_IRRADIATOR,
        HEAT_SINK_BASE: TILE_HEAT_SINK_BASE
      },
      evaluate,
      createOptimizer,
      objectiveValue,
      scoreMetrics
    };
  }

  function titleCase(value) {
    return value.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }

  function shortName(key) {
    const clean = key.replace(/^active_/, 'A-');
    const parts = clean.split('_');
    if (parts.length === 1) return parts[0].slice(0, 2).replace(/^./, c => c.toUpperCase());
    return parts.map(p => p[0]).join('').slice(0, 3).toUpperCase();
  }

  return { createEngine };
});
