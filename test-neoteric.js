const assert = require('assert');
const config = require('./web/neoteric-data.js');
const { createEngine } = require('./web/neoteric-engine.js');

const engine = createEngine(config);
const fuel = config.fuels.find(f => f.name === 'leu-235' && f.subtype === '');

function idx3(x, y, z) {
  return (z * 3 + y) * 3 + x;
}

function sinkTile(key) {
  return engine.TILE.HEAT_SINK_BASE + config.heatSinks.findIndex(s => s.key === key);
}

function evaluate3(state) {
  return engine.evaluate(state, { x: 3, y: 3, z: 3 }, fuel, true);
}

assert.strictEqual(config.fuels.length, 109);
assert.strictEqual(config.heatSinks.length, 41);
assert.strictEqual(config.heatSinks.filter(s => s.active).length, 6);

const oxide = config.fuels.find(f => f.name === 'leu-235' && f.subtype === '_ox');
const nitride = config.fuels.find(f => f.name === 'leu-235' && f.subtype === '_ni');
const zirconium = config.fuels.find(f => f.name === 'leu-235' && f.subtype === '_za');
assert.deepStrictEqual(
  [oxide.energy, oxide.heat, nitride.energy, nitride.heat, zirconium.energy, zirconium.heat],
  [336, 62.5, 384, 94, 300, 69]
);
assert.deepStrictEqual(oxide.key, ['fuel', 'uranium', 'leu-235', 'ox']);

{
  const state = new Uint8Array(27);
  state[idx3(1, 1, 1)] = engine.TILE.FUEL;
  state[idx3(1, 1, 0)] = sinkTile('water');
  const result = evaluate3(state);
  assert.strictEqual(result.validHeatSinks, 1);
  assert.strictEqual(result.invalidHeatSinks, 0);
  assert.strictEqual(result.cooling, 60);
}

{
  const state = new Uint8Array(27);
  state[idx3(1, 1, 1)] = engine.TILE.FUEL;
  const result = evaluate3(state);
  assert.strictEqual(result.maxHeat, 3800000);
  assert.strictEqual(result.meltdownSeconds, 3800);
  assert.strictEqual(result.cooldownSeconds, Infinity);
  assert(result.burstAverageEnergy > result.energy);
  assert(result.burstPeakEnergy > result.burstAverageEnergy);
  assert.strictEqual(result.cycleAverageEnergy, 0);
}

{
  const inactive = new Uint8Array(27);
  inactive[idx3(2, 1, 1)] = engine.TILE.MOD_GRAPHITE;
  inactive[idx3(2, 1, 0)] = sinkTile('quartz');
  assert.strictEqual(evaluate3(inactive).validHeatSinks, 0);

  const active = new Uint8Array(27);
  active[idx3(1, 1, 1)] = engine.TILE.FUEL;
  active[idx3(2, 1, 1)] = engine.TILE.MOD_GRAPHITE;
  active[idx3(2, 1, 0)] = sinkTile('quartz');
  const result = evaluate3(active);
  assert.strictEqual(result.validHeatSinks, 1);
  assert.strictEqual(result.cooling, 90);
}

{
  const state = new Uint8Array(27);
  state[idx3(1, 1, 1)] = engine.TILE.FUEL;
  state[idx3(0, 1, 1)] = engine.TILE.FUEL;
  const result = evaluate3(state);
  assert.strictEqual(result.cellsHeatMult, 6);
  assert.strictEqual(result.cellsEnergyMult, 4);
}

{
  const state = new Uint8Array(27);
  state[idx3(1, 1, 1)] = sinkTile('gold');
  state[idx3(1, 0, 1)] = sinkTile('water');
  state[idx3(1, 2, 1)] = sinkTile('redstone');
  state[idx3(0, 0, 1)] = engine.TILE.FUEL;
  state[idx3(0, 2, 1)] = engine.TILE.FUEL;
  const result = evaluate3(state);
  assert.strictEqual(result.validHeatSinks, 3);
  assert.strictEqual(result.invalidHeatSinks, 0);
  assert.strictEqual(result.cooling, 270);
}

{
  const state = new Uint8Array(27);
  const set = (x, y, z, tile) => { state[idx3(x, y, z)] = tile; };
  set(0, 0, 0, sinkTile('lapis')); set(1, 0, 0, sinkTile('water')); set(2, 0, 0, sinkTile('lapis'));
  set(0, 0, 1, engine.TILE.FUEL); set(1, 0, 1, engine.TILE.FUEL); set(2, 0, 1, engine.TILE.FUEL);
  set(0, 0, 2, sinkTile('lapis')); set(1, 0, 2, sinkTile('water')); set(2, 0, 2, sinkTile('lapis'));
  set(0, 1, 0, sinkTile('tin')); set(2, 1, 0, sinkTile('tin'));
  set(0, 1, 1, engine.TILE.MOD_GRAPHITE); set(1, 1, 1, engine.TILE.MOD_GRAPHITE); set(2, 1, 1, engine.TILE.MOD_GRAPHITE);
  set(0, 1, 2, sinkTile('tin')); set(2, 1, 2, sinkTile('tin'));
  set(0, 2, 0, sinkTile('lapis')); set(2, 2, 0, sinkTile('lapis'));
  set(0, 2, 1, engine.TILE.FUEL); set(1, 2, 1, engine.TILE.IRRADIATOR); set(2, 2, 1, engine.TILE.FUEL);
  set(0, 2, 2, sinkTile('lapis')); set(2, 2, 2, sinkTile('lapis'));
  const result = evaluate3(state);
  assert.strictEqual(result.validHeatSinks, 14);
  assert.strictEqual(result.invalidHeatSinks, 0);
  assert.strictEqual(result.validIrradiators, 1);
  assert.strictEqual(result.invalidIrradiators, 0);
  assert(Math.abs(result.heat - 1431.6666666667) < 0.001);
  assert.strictEqual(result.cooling, 1560);
  assert(Math.abs(result.energy - 3603.6) < 0.001);
  assert(result.netHeat < 0);
}

{
  const limits = {};
  for (const sink of config.heatSinks) if (sink.active) limits[sink.key] = 0;
  const optimizer = engine.createOptimizer({
    sizeX: 3,
    sizeY: 3,
    sizeZ: 3,
    fuel,
    goal: 'output',
    symX: true,
    symY: true,
    symZ: true,
    limits,
    seed: 123
  });
  optimizer.step(20000);
  const best = optimizer.getBest();
  assert(best, 'optimizer produced no best design');
  assert.strictEqual(best.metrics.heatNeutral, true);
  assert.strictEqual(best.metrics.invalidHeatSinks, 0);
  assert(best.metrics.energy > 0);

  for (const goal of ['fueluse', 'irradiation']) {
    const goalOptimizer = engine.createOptimizer({
      sizeX: 5,
      sizeY: 5,
      sizeZ: 5,
      fuel,
      goal,
      symX: true,
      symY: true,
      symZ: true,
      limits,
      seed: 1
    });
    goalOptimizer.step(30000);
    const goalBest = goalOptimizer.getBest();
    assert.strictEqual(goalBest.metrics.heatNeutral, true);
    assert.strictEqual(goalBest.metrics.invalidHeatSinks + goalBest.metrics.invalidIrradiators, 0);
    if (goal === 'fueluse') assert(goalBest.metrics.fuelCells >= 30);
    if (goal === 'irradiation') assert(goalBest.metrics.effectiveIrradiation > 0);
  }

  const burstOptimizer = engine.createOptimizer({
    sizeX: 5,
    sizeY: 5,
    sizeZ: 5,
    fuel,
    goal: 'burst',
    symX: true,
    symY: true,
    symZ: true,
    limits,
    seed: 123
  });
  burstOptimizer.step(20000);
  const burstBest = burstOptimizer.getBest();
  assert(burstBest, 'burst optimizer produced no best design');
  assert(burstBest.metrics.netHeat > 0);
  assert(burstBest.metrics.cooling > 0);
  assert.strictEqual(burstBest.metrics.invalidHeatSinks + burstBest.metrics.invalidIrradiators, 0);
  assert(burstBest.metrics.burstAverageEnergy > burstBest.metrics.energy);
  assert(burstBest.metrics.burstPeakEnergy > burstBest.metrics.burstAverageEnergy);
  assert(burstBest.metrics.cycleAverageEnergy > 0);
  assert(Number.isFinite(burstBest.metrics.meltdownSeconds));
}

console.log('All Neoteric simulator and optimizer tests passed.');
