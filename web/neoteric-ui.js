(() => {
  const config = window.NEOTERIC_CONFIG;
  const engine = window.NeotericEngine.createEngine(config);

  const elements = {
    sizeX: document.getElementById('sizeX'),
    sizeY: document.getElementById('sizeY'),
    sizeZ: document.getElementById('sizeZ'),
    fuelBase: document.getElementById('fuelBase'),
    fuelVariant: document.getElementById('fuelVariant'),
    fuelStats: document.getElementById('fuelStats'),
    limitGrid: document.getElementById('limitGrid'),
    run: document.getElementById('run'),
    pause: document.getElementById('pause'),
    stop: document.getElementById('stop'),
    download: document.getElementById('download'),
    copyCommand: document.getElementById('copyCommand'),
    progress: document.getElementById('progress'),
    status: document.getElementById('status'),
    metrics: document.getElementById('metrics'),
    layers: document.getElementById('layers'),
    resources: document.getElementById('resources')
  };

  let optimizer = null;
  let timeout = null;
  let runSettings = null;
  let shownBestIteration = -1;
  let iterationsPerSecond = 0;

  const fuelGroups = new Map();
  for (const fuel of config.fuels) {
    const key = fuel.group + '|' + fuel.name;
    if (!fuelGroups.has(key)) fuelGroups.set(key, []);
    fuelGroups.get(key).push(fuel);
  }

  for (const [key, variants] of fuelGroups) {
    const first = variants[0];
    const option = document.createElement('option');
    option.value = key;
    option.textContent = first.name.toUpperCase() + ' [' + first.group + ']';
    if (first.name === 'leu-235') option.selected = true;
    elements.fuelBase.appendChild(option);
  }

  function updateFuelVariants() {
    const variants = fuelGroups.get(elements.fuelBase.value) || [];
    elements.fuelVariant.textContent = '';
    for (const fuel of variants) {
      const option = document.createElement('option');
      option.value = fuel.key.join('|');
      option.textContent = fuel.variant + ' — ' + fuel.energy + ' FE/t, ' + trimNumber(fuel.heat) + ' H/t';
      elements.fuelVariant.appendChild(option);
    }
    updateFuelStats();
  }

  function selectedFuel() {
    const selected = elements.fuelVariant.value.split('|');
    return config.fuels.find(fuel => fuel.key.join('|') === selected.join('|')) || config.fuels[0];
  }

  function updateFuelStats() {
    const fuel = selectedFuel();
    if (!fuel) return;
    elements.fuelStats.textContent =
      fuel.label + ': ' + fuel.energy + ' FE/t base, ' + trimNumber(fuel.heat) + ' heat/t, ' +
      fuel.depletion + ' s depletion (' + fuel.depletion * 20 + ' ticks), criticality ' + fuel.criticality;
  }

  elements.fuelBase.addEventListener('change', updateFuelVariants);
  elements.fuelVariant.addEventListener('change', updateFuelStats);
  updateFuelVariants();

  function heatSinkTitle(def) {
    const sink = config.heatSinks.find(item => item.key === def.key);
    if (!sink) return def.label;
    return def.label + '\nCooling: ' + sink.heat + '/t\nRules: ' + sink.rules.join(' AND ');
  }

  function populateLimits() {
    const defs = engine.tileDefs.filter(def =>
      !['air', 'reserved'].includes(def.kind)
    );
    for (const def of defs) {
      const item = document.createElement('label');
      item.className = 'limit-item' + (def.active ? ' active-limit' : '');
      item.title = def.kind === 'heat_sink' ? heatSinkTitle(def) : def.label;
      const name = document.createElement('span');
      name.textContent = def.label;
      const input = document.createElement('input');
      input.type = 'text';
      input.inputMode = 'numeric';
      input.dataset.key = def.key;
      input.placeholder = '∞';
      if (def.active) input.value = '0';
      item.append(name, input);
      elements.limitGrid.appendChild(item);
    }
  }
  populateLimits();

  function trimNumber(value) {
    return Number(value.toFixed(4)).toString();
  }

  function formatNumber(value, digits) {
    if (!Number.isFinite(value)) return '∞';
    const abs = Math.abs(value);
    const maximumFractionDigits = digits !== undefined ? digits : (abs >= 1000 ? 0 : abs >= 10 ? 1 : 2);
    return new Intl.NumberFormat(undefined, { maximumFractionDigits }).format(value);
  }

  function parsePositiveDimension(input, name) {
    const value = Number(input.value);
    if (!Number.isInteger(value) || value < 1 || value > 24) {
      throw new Error(name + ' must be an integer from 1 through 24.');
    }
    return value;
  }

  function parseLimit(input) {
    const raw = input.value.trim();
    if (!raw) return Infinity;
    const value = Number(raw);
    if (!Number.isInteger(value) || value < 0) {
      throw new Error('Block limit for ' + input.dataset.key + ' must be blank or a non-negative integer.');
    }
    return value;
  }

  function readSettings() {
    const limits = {};
    for (const input of elements.limitGrid.querySelectorAll('input')) {
      limits[input.dataset.key] = parseLimit(input);
    }
    return {
      sizeX: parsePositiveDimension(elements.sizeX, 'Width'),
      sizeY: parsePositiveDimension(elements.sizeY, 'Height'),
      sizeZ: parsePositiveDimension(elements.sizeZ, 'Depth'),
      fuel: selectedFuel(),
      goal: document.querySelector('input[name="goal"]:checked').value,
      symX: document.getElementById('symX').checked,
      symY: document.getElementById('symY').checked,
      symZ: document.getElementById('symZ').checked,
      limits,
      seed: 0x5EED123
    };
  }

  function setInputsDisabled(disabled) {
    for (const input of document.querySelectorAll('#settings input, #settings select')) {
      input.disabled = disabled;
    }
  }

  function updateButtons() {
    elements.run.disabled = timeout !== null;
    elements.pause.disabled = timeout === null;
    elements.stop.disabled = optimizer === null;
    elements.run.textContent = optimizer === null ? 'Run' : 'Resume';
  }

  function schedule() {
    timeout = window.setTimeout(step, 0);
    updateButtons();
  }

  function step() {
    if (!optimizer) return;
    const before = optimizer.getIteration();
    const start = performance.now();
    optimizer.stepInteractive();
    const elapsed = Math.max(1, performance.now() - start);
    const count = optimizer.getIteration() - before;
    const instantRate = count * 1000 / elapsed;
    iterationsPerSecond = iterationsPerSecond ? iterationsPerSecond * 0.85 + instantRate * 0.15 : instantRate;
    const best = optimizer.getBest();
    if (best && best.iteration !== shownBestIteration) {
      shownBestIteration = best.iteration;
      displayBest(best);
    }
    elements.progress.textContent =
      optimizer.getIteration().toLocaleString() + ' iterations • ' +
      formatNumber(iterationsPerSecond, 0) + ' iterations/s';
    schedule();
  }

  function metric(name, value, className) {
    const box = document.createElement('div');
    box.className = 'metric';
    const label = document.createElement('div');
    label.className = 'name';
    label.textContent = name;
    const val = document.createElement('div');
    val.className = 'value' + (className ? ' ' + className : '');
    val.textContent = value;
    box.append(label, val);
    return box;
  }

  function displayBest(best) {
    const dims = { x: runSettings.sizeX, y: runSettings.sizeY, z: runSettings.sizeZ };
    const detailed = engine.evaluate(best.state, dims, runSettings.fuel, true);
    const metrics = detailed;
    const burstMode = runSettings.goal === 'burst';
    const invalidBlocks = metrics.invalidHeatSinks + metrics.invalidIrradiators;
    elements.metrics.textContent = '';
    const boxes = [
      metric(burstMode ? 'Cold FE/t' : 'FE/t', formatNumber(metrics.energy)),
      metric('Heat/t', formatNumber(metrics.heat)),
      metric('Cooling/t', formatNumber(metrics.cooling)),
      metric('Net heat/t', formatNumber(metrics.netHeat), metrics.netHeat <= 0 ? 'status-good' : (burstMode ? 'status-warn' : 'status-bad')),
      metric('Heat multiplier', formatNumber(metrics.heatMultiplier, 2)),
      metric('Fuel cells', formatNumber(metrics.fuelCells, 0)),
      metric('Active moderators', formatNumber(metrics.activeModerators, 0)),
      metric('FE per rod', formatNumber(metrics.energyPerRod)),
      metric(burstMode ? 'Burst fuel use / hour' : 'Fuel use / hour', formatNumber(burstMode ? metrics.burstAverageFuelUsePerHour : metrics.fuelUsePerHour)),
      metric('Effective irradiation', formatNumber(metrics.effectiveIrradiation, 0)),
      metric('Valid heat sinks', formatNumber(metrics.validHeatSinks, 0)),
      metric('Invalid blocks', formatNumber(invalidBlocks, 0), invalidBlocks ? 'status-bad' : 'status-good')
    ];
    if (burstMode) {
      boxes.push(
        metric('Burst avg FE/t', formatNumber(metrics.burstAverageEnergy)),
        metric('Peak FE/t', formatNumber(metrics.burstPeakEnergy)),
        metric('Cycle avg FE/t', formatNumber(metrics.cycleAverageEnergy)),
        metric('Meltdown time', formatNumber(metrics.meltdownSeconds) + ' s'),
        metric('Cooldown time', formatNumber(metrics.cooldownSeconds) + ' s'),
        metric('Energy per burst', formatNumber(metrics.burstTotalEnergy) + ' FE')
      );
    }
    elements.metrics.append(...boxes);

    if (burstMode && metrics.netHeat > 1e-9) {
      elements.status.textContent = (invalidBlocks ?
        'Burst design, but some blocks do not satisfy their placement rules. ' :
        'Burst design. ') +
        'Meltdown in ' + formatNumber(metrics.meltdownSeconds) + ' seconds from empty heat; full cooldown takes ' + formatNumber(metrics.cooldownSeconds) + ' seconds.';
      elements.status.className = invalidBlocks ? 'status-bad' : 'status-warn';
    } else if (burstMode) {
      elements.status.textContent = 'No heat-positive burst design found yet.';
      elements.status.className = 'status-bad';
    } else if (metrics.heatNeutral && invalidBlocks === 0) {
      elements.status.textContent = 'Heat-neutral design. All placed heat sinks and irradiators satisfy their placement rules.';
      elements.status.className = 'status-good';
    } else if (metrics.heatNeutral) {
      elements.status.textContent = 'Heat-neutral, but some blocks do not satisfy their placement rules.';
      elements.status.className = 'status-warn';
    } else {
      elements.status.textContent = 'No heat-neutral design found yet. This design would melt down in ' + formatNumber(metrics.meltdownSeconds) + ' seconds.';
      elements.status.className = 'status-bad';
    }

    renderLayers(best.state, dims, detailed);
    renderResources(best.state, dims, metrics);
    elements.download.disabled = false;
    elements.copyCommand.disabled = false;
  }

  const palette = {
    water: '#166fc2', iron: '#a99d91', redstone: '#bd3030', quartz: '#aaa49d', obsidian: '#332052',
    nether_brick: '#65302f', glowstone: '#b98f22', lapis: '#254da6', gold: '#c79a12', prismarine: '#4c9b88',
    slime: '#68b957', end_stone: '#b8b47b', purpur: '#9860b8', diamond: '#57c5d5', emerald: '#2d9957',
    copper: '#a7643d', tin: '#91a8ba', lead: '#495366', boron: '#9095a4', lithium: '#9a78bf',
    magnesium: '#c985b2', manganese: '#7e88aa', aluminum: '#a9d6ca', silver: '#c6c0ba', fluorite: '#6b9e7f',
    villiaumite: '#835047', carobbiite: '#7d8340', arsenic: '#73776c', liquid_nitrogen: '#348847',
    liquid_helium: '#bd6f6f', enderium: '#147878', cryotheum: '#2494cf', cobalt: '#2b55ad',
    netherite: '#4a3f45', platinum: '#a9bdca'
  };

  function tileColor(def) {
    if (def.kind === 'fuel') return '#a93226';
    if (def.key === 'graphite') return '#24272b';
    if (def.key === 'beryllium') return '#4f7658';
    if (def.kind === 'irradiator') return def.key === 'pile_irradiator' ? '#813fc0' : '#684098';
    if (def.kind === 'heat_sink') {
      const baseKey = def.key.replace(/^active_/, '');
      return palette[baseKey] || '#5d718a';
    }
    return '#4c586e';
  }

  function renderLayers(state, dims, metrics) {
    elements.layers.textContent = '';
    const invalid = new Set([
      ...(metrics.invalidHeatSinkPositions || []),
      ...(metrics.invalidIrradiatorPositions || [])
    ]);
    for (let y = 0; y < dims.y; ++y) {
      const layer = document.createElement('div');
      layer.className = 'layer';
      const title = document.createElement('div');
      title.className = 'layer-title';
      title.textContent = 'Layer ' + (y + 1);
      const grid = document.createElement('div');
      grid.className = 'layer-grid';
      grid.style.gridTemplateColumns = 'repeat(' + dims.x + ', auto)';
      for (let z = 0; z < dims.z; ++z) {
        for (let x = 0; x < dims.x; ++x) {
          const index = (z * dims.y + y) * dims.x + x;
          const tile = state[index];
          const def = engine.tileDefs[tile];
          const cell = document.createElement('span');
          cell.className = 'tile' + (tile === engine.TILE.AIR ? ' air' : '') + (invalid.has(index) ? ' invalid' : '');
          cell.textContent = def.short;
          cell.title = def.label + (invalid.has(index) ? ' — invalid placement' : '');
          if (tile !== engine.TILE.AIR) cell.style.background = tileColor(def);
          grid.appendChild(cell);
        }
      }
      layer.append(title, grid);
      elements.layers.appendChild(layer);
    }
  }

  function renderResources(state, dims, metrics) {
    elements.resources.textContent = '';
    const counts = new Array(engine.tileDefs.length).fill(0);
    for (const tile of state) ++counts[tile];
    const coreItems = [];
    const sinkItems = [];
    const shellBlocks = (dims.x + 2) * (dims.y + 2) * (dims.z + 2) - dims.x * dims.y * dims.z;
    coreItems.push(['Casing-equivalent shell blocks', shellBlocks]);
    for (let tile = 1; tile < engine.tileDefs.length; ++tile) {
      if (!counts[tile]) continue;
      const def = engine.tileDefs[tile];
      if (def.kind === 'reserved') continue;
      if (def.kind === 'heat_sink') sinkItems.push([def.label, counts[tile]]);
      else coreItems.push([def.label, counts[tile]]);
    }
    sinkItems.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    const coolantItems = Object.entries(metrics.coolantPerTick).map(([name, amount]) => [name + ' coolant', amount + ' mB/t']);
    elements.resources.append(
      resourceColumn('Structure and core', coreItems),
      resourceColumn('Heat sinks', sinkItems),
      resourceColumn('Active coolant required', coolantItems)
    );
  }

  function resourceColumn(title, items) {
    const box = document.createElement('div');
    const heading = document.createElement('h3');
    heading.textContent = title;
    const list = document.createElement('ul');
    list.className = 'resource-list';
    if (!items.length) {
      const item = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = 'None';
      const count = document.createElement('span');
      count.textContent = '—';
      item.append(label, count);
      list.appendChild(item);
    } else {
      for (const [labelText, countText] of items) {
        const item = document.createElement('li');
        const label = document.createElement('span');
        label.textContent = labelText;
        const count = document.createElement('span');
        count.textContent = typeof countText === 'number' ? '× ' + countText.toLocaleString() : countText;
        item.append(label, count);
        list.appendChild(item);
      }
    }
    box.append(heading, list);
    return box;
  }

  function designCells(state, dims) {
    const cells = [];
    for (let z = 0; z < dims.z; ++z) {
      for (let y = 0; y < dims.y; ++y) {
        for (let x = 0; x < dims.x; ++x) {
          const index = (z * dims.y + y) * dims.x + x;
          const tile = state[index];
          if (tile === engine.TILE.AIR) continue;
          cells.push({ x, y, z, block: engine.tileDefs[tile].block });
        }
      }
    }
    return cells;
  }

  function downloadBlob(filename, text, type) {
    const blob = new Blob([text], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function snbtDouble(value) {
    const rounded = Number(value.toFixed(6));
    let text = String(rounded);
    if (!text.includes('.') && !text.includes('e') && !text.includes('E')) text += '.0';
    return text + 'd';
  }

  function currentDesignParts() {
    if (!optimizer || !optimizer.getBest() || !runSettings) return null;
    const best = optimizer.getBest();
    const dims = { x: runSettings.sizeX, y: runSettings.sizeY, z: runSettings.sizeZ };
    const metrics = engine.evaluate(best.state, dims, runSettings.fuel, false);
    return { best, dims, metrics, cells: designCells(best.state, dims), fuel: runSettings.fuel };
  }

  function planCommand(parts) {
    const cells = parts.cells.map(cell =>
      '{x:' + cell.x + ',y:' + cell.y + ',z:' + cell.z + ',block:' + JSON.stringify(cell.block) + '}'
    ).join(',');
    const fuelKey = parts.fuel.key.map(value => JSON.stringify(value)).join(',');
    return '/give @p nuclearcraft:fission_reactor_plan{ncData:{FissionDesign:{' +
      'sizeX:' + parts.dims.x +
      ',sizeY:' + parts.dims.y +
      ',sizeZ:' + parts.dims.z +
      ',cells:[' + cells + ']' +
      ',Fuel:[' + fuelKey + ']' +
      ',NetHeat:' + snbtDouble(parts.metrics.netHeat) +
      ',FeGen:' + Math.floor(parts.metrics.energy) +
      '}}} 1';
  }

  function downloadBest() {
    const parts = currentDesignParts();
    if (!parts) return;
    const design = {
      format: 'nuclearcraft-neoteric-fission-design-v1',
      pack: config.pack,
      modVersion: config.modVersion,
      sizeX: parts.dims.x,
      sizeY: parts.dims.y,
      sizeZ: parts.dims.z,
      fuel: {
        label: parts.fuel.label,
        key: parts.fuel.key
      },
      metrics: {
        fePerTick: parts.metrics.energy,
        heatPerTick: parts.metrics.heat,
        coolingPerTick: parts.metrics.cooling,
        netHeatPerTick: parts.metrics.netHeat,
        fuelUsePerHour: parts.metrics.fuelUsePerHour,
        burstAverageFuelUsePerHour: parts.metrics.burstAverageFuelUsePerHour,
        energyPerRod: parts.metrics.energyPerRod,
        effectiveIrradiation: parts.metrics.effectiveIrradiation,
        burstAverageFePerTick: parts.metrics.burstAverageEnergy,
        burstPeakFePerTick: parts.metrics.burstPeakEnergy,
        cycleAverageFePerTick: parts.metrics.cycleAverageEnergy,
        meltdownSeconds: parts.metrics.meltdownSeconds,
        cooldownSeconds: parts.metrics.cooldownSeconds
      },
      cells: parts.cells
    };
    downloadBlob(
      'neoteric-fission-' + parts.dims.x + 'x' + parts.dims.y + 'x' + parts.dims.z + '-' + parts.fuel.name + parts.fuel.subtype + '.json',
      JSON.stringify(design, null, 2),
      'application/json'
    );
  }

  async function copyPlanCommand() {
    const parts = currentDesignParts();
    if (!parts) return;
    const command = planCommand(parts);
    try {
      await navigator.clipboard.writeText(command);
      const oldText = elements.copyCommand.textContent;
      elements.copyCommand.textContent = 'Copied';
      window.setTimeout(() => { elements.copyCommand.textContent = oldText; }, 1200);
    } catch (error) {
      downloadBlob('neoteric-fission-plan-command.txt', command, 'text/plain');
    }
  }

  elements.run.addEventListener('click', () => {
    if (timeout !== null) return;
    if (!optimizer) {
      try {
        runSettings = readSettings();
      } catch (error) {
        alert(error.message);
        return;
      }
      optimizer = engine.createOptimizer(runSettings);
      shownBestIteration = -1;
      iterationsPerSecond = 0;
      elements.download.disabled = true;
      elements.copyCommand.disabled = true;
      setInputsDisabled(true);
    }
    schedule();
  });

  elements.pause.addEventListener('click', () => {
    if (timeout === null) return;
    clearTimeout(timeout);
    timeout = null;
    updateButtons();
  });

  elements.stop.addEventListener('click', () => {
    if (!optimizer) return;
    if (timeout !== null) {
      clearTimeout(timeout);
      timeout = null;
    }
    optimizer = null;
    runSettings = null;
    elements.progress.textContent = '';
    elements.download.disabled = true;
    elements.copyCommand.disabled = true;
    setInputsDisabled(false);
    updateButtons();
  });

  elements.download.addEventListener('click', downloadBest);
  elements.copyCommand.addEventListener('click', copyPlanCommand);
  updateButtons();
})();
