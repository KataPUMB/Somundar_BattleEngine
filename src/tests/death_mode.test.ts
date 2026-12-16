import { test } from 'node:test';
import assert from 'node:assert/strict';
import { creature, loadData, setup, start, summoner } from './helpers.js';
import { beginRound, createBattle, resolveRound } from '../engine/pipeline/battle.js';
import { defeatIfZero } from '../engine/pipeline/techniques.js';
import { legalActions } from '../engine/legality/actions.js';

test('death: posición personal, transformación gratuita, retirada a 1 PV y penalización única', () => {
  const data = loadData();
  const form = 'vinculo_palmatagma_forma_garras_de_topo';
  const baseStats = { hp: 60, atk: 20, def: 10, mdef: 10, matk: 20, spe: 20 };
  const bond = creature('fuente', { speciesId: 'palmatagma', nv: 70, equippedTechniques: [] });
  const a = setup(summoner('a', 'arconte', { amplitude: 400, baseStats, equippedTechniques: [form] }), [bond]);
  a.deathMode = true;
  const b = setup(summoner('b'), [creature('rival')]);
  const st = start(data, a, b);
  assert.equal(st.sides[0].combatants[1]!.stable.atk, 80);
  const round = beginRound(data, st, [{ side: 0, form }]);
  const side = round.sides[0];
  const human = side.combatants[1]!;
  const ctx = { st: round, data, controllers: {} };
  assert.equal(human.stable.atk, 100);
  assert.ok(legalActions(ctx, 'S0H').some(o => o.legal && o.action.kind === 'technique'));
  const ally = side.combatants[0]!;
  const speed = ally.stable.spe;
  human.hp = 0;
  defeatIfZero(ctx, human);
  defeatIfZero(ctx, human);
  assert.equal(human.hp, 1);
  assert.equal(human.location, 'out');
  assert.equal(ally.stable.spe, Math.round(speed * 0.9));
  assert.deepEqual(legalActions(ctx, 'S0H'), []);
  assert.equal(side.positions.find(p => p.personal)?.occupantUid, null);
});

test('la acción personal alcanza al invocador enemigo en su propia posición', () => {
  const data = loadData();
  const id = 'vinculo_cervolasto_arco_de_descarga';
  const baseStats = { hp: 100, atk: 20, def: 20, matk: 20, mdef: 20, spe: 20 };
  const makeSide = (tag: string) => setup(
    summoner(tag, 'arconte', { amplitude: 400, baseStats, equippedTechniques: [id] }),
    [creature('fuente', { speciesId: 'cervolasto', nv: 70, equippedTechniques: [id] })],
  );
  const sides = [makeSide('a'), makeSide('b')] as const;
  const st = createBattle(data, [...sides], { mode: 'death', seed: 1 });
  const result = resolveRound(data, beginRound(data, st), {
    S0P0: { kind: 'dodge' }, S1P0: { kind: 'dodge' }, S1H: { kind: 'wait' },
    S0H: { kind: 'technique', techniqueId: id, target: { kind: 'position', positionId: 'S1H' } },
  });
  assert.ok(result.log.some(e => e.type === 'damage' && e.actor === 'summoner:0' && e.targets?.includes('summoner:1')));
  const defended = resolveRound(data, beginRound(data, st), {
    S0P0: { kind: 'dodge' }, S1H: { kind: 'protect', positionId: 'S1P0' },
    S0H: { kind: 'technique', techniqueId: id, target: { kind: 'position', positionId: 'S1H' } },
    S1P0: { kind: 'technique', techniqueId: id, target: { kind: 'position', positionId: 'S0H' } },
  });
  assert.ok(defended.log.some(e => e.type === 'damage' && e.actor === 'summoner:0' && e.targets?.includes('1:fuente')));
  assert.ok(defended.log.some(e => e.type === 'damage' && e.actor === '1:fuente' && e.targets?.includes('summoner:0')));
  assert.equal(defended.sides[1].combatants[1]!.hp, st.sides[1].combatants[1]!.hp);
  assert.equal(defended.sides[1].combatants[1]!.protectorPositionId, undefined);
  const switching = makeSide('b');
  switching.preparation.creatures.push(creature('relevo'));
  const switched = resolveRound(data, beginRound(data, createBattle(data, [makeSide('a'), switching], { mode: 'death', seed: 1 })), {
    S0P0: { kind: 'dodge' }, S1H: { kind: 'protect', positionId: 'S1P0' },
    S0H: { kind: 'technique', techniqueId: id, target: { kind: 'position', positionId: 'S1H' } },
    S1P0: { kind: 'switch', incomingId: 'relevo' },
  });
  assert.ok(switched.log.some(e => e.type === 'damage' && e.actor === 'summoner:0' && e.targets?.includes('1:relevo')));
  for (const mode of ['normal', 'battle'] as const) {
    const other = createBattle(data, [...sides], { mode, seed: 1 });
    assert.ok(other.sides.every(side => !side.positions.some(p => p.personal)));
  }
});

test('las diez magias básicas están disponibles en strict con una fuente válida', () => {
  const data = loadData();
  const spells = [...data.capabilities.values()].filter(cap => cap.sourceSpeciesList);
  assert.equal(spells.length, 10);
  for (const cap of spells) {
    const source = cap.sourceSpeciesList![0]!;
    const side = setup(summoner('humano', 'invocador', {
      amplitude: 250, baseStats: { hp: 60, atk: 20, def: 10, matk: 20, mdef: 10, spe: 20 },
      equippedTechniques: [cap.id],
    }), [creature('fuente', { speciesId: source, nv: 100, equippedTechniques: [] })]);
    const st = createBattle(data, [side, side], { mode: 'death', seed: 1 });
    const options = legalActions({ data, st, controllers: {} }, 'S0H');
    assert.ok(options.some(o => o.legal && o.action.kind === 'technique' && o.action.techniqueId === cap.id), cap.id);
  }
  assert.deepEqual(data.capabilities.get('basica_hielo_toque_helador')?.sourceSpeciesList, ['gelapagos', 'vhalgrim']);
});
