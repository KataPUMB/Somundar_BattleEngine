import { availableForms } from '../engine/pipeline/summoner.js';
import { readSync } from 'node:fs';
import type { GameData } from '../data/schema.js';
import type { Action, BattleState, Declarations, SideIndex, TargetDecl } from '../engine/model/battle.js';
import type { ActionOption } from '../engine/legality/actions.js';
import type { Policy } from '../engine/ai/random.js';
import type { RoundStartChoice, ColonyChoice, RoundStartDecision } from '../engine/pipeline/battle.js';
import { dodgeChance } from '../engine/rules/accuracy.js';
import { availableCorpses, hordeHitPlan, hordeHits, presentCorpses, usableCorpses } from '../engine/rules/horde.js';
import { recordInput } from './transcript.js';
import { activeEffectLines, creatureName, statusLine, techName } from './format.js';

function readLineSync(): string {
  const buf = Buffer.alloc(1);
  let s = '';
  for (;;) {
    let n: number;
    try {
      n = readSync(0, buf, 0, 1, null);
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'EAGAIN') continue;
      throw e;
    }
    if (n === 0) {
      if (s === '') throw new Error('entrada cerrada');
      break;
    }
    const ch = buf.toString('utf8', 0, 1);
    if (ch === '\n') break;
    s += ch;
  }
  const line = s.replace(/\r$/, '').trim();
  recordInput(line);
  return line;
}

function ask(question: string, max: number, allowZero = false): number {
  for (;;) {
    process.stdout.write(`${question} `);
    const n = Number(readLineSync());
    if (Number.isInteger(n) && n <= max && (n >= 1 || (allowZero && n === 0))) return n;
    console.log(`  Opcion no valida (${allowZero ? 0 : 1}-${max}).`);
  }
}

function printBoard(data: GameData, st: BattleState, side: SideIndex, title = `ronda ${st.round}`): void {
  const foe: SideIndex = side === 0 ? 1 : 0;
  console.log(`\n--- ${st.sides[side].summoner.name}: ${title} ---`);
  for (const s of [foe, side]) {
    for (const p of st.sides[s].positions) {
      const c = p.occupantUid ? st.sides[s].combatants.find((x) => x.uid === p.occupantUid)! : null;
      console.log(`  ${p.id}${p.temporary ? '*' : ''} ${s === side ? '(tuya)' : '(rival)'}: ${c ? `${creatureName(st, c.uid)} ${statusLine(c, data)}` : 'vacia'}`);
    }
  }
  const reserves = st.sides[side].combatants.filter((c) => c.location !== 'field');
  if (reserves.length) console.log(`  Intermedio: ${reserves.map((c) => `${c.displayName} ${c.location === 'defeated' ? '(derrotada)' : statusLine(c, data)}`).join(' | ')}`);
  const foeLeft = st.sides[foe].combatants.filter((c) => c.location === 'intermedio').length;
  console.log(`  Reservas viables del rival: ${foeLeft}`);
  const effects = activeEffectLines(data, st, side);
  console.log(effects.length ? effects.map((l) => `  ${l}`).join('\n') : '  Sin efectos de campo activos');
}

function describe(data: GameData, st: BattleState, positionId: string, o: ActionOption): string {
  const a = o.action;
  const own = (creatureId: string) => creatureName(st, `${positionId.charAt(1)}:${creatureId}`);
  const user = st.sides.flatMap((s) => s.combatants).find((c) => c.positionId === positionId);
  switch (a.kind) {
    case 'technique': {
      const t = data.techniques.get(a.techniqueId);
      const horde = t?.override?.handler === 'horda' && user ? ` (${usableCorpses(presentCorpses(user.colony, user.creature, false), user.hp, user.maxHp, user.colony ? availableCorpses(user.colony) : 3)} cadaveres utilizables: ${hordeHits(usableCorpses(presentCorpses(user.colony, user.creature, false), user.hp, user.maxHp, user.colony ? availableCorpses(user.colony) : 3))} impactos en total)` : '';
      return `${techName(data, a.techniqueId)} [${t?.class}, ${t?.type ?? 'sin tipo'}, PB ${t?.power?.perHit ?? '-'}${t?.power?.hits && t.power.hits.max > 1 ? ` x${t.power.hits.min}-${t.power.hits.max}` : ''}, prio ${t?.priority}, ${t?.targeting}]${horde}${o.reason === 'ejecucion de la carga' ? ' (ejecutar carga)' : ''}`;
    }
    case 'corpses': return `Reducir la materializacion de la colonia (${user?.colony?.materialized ?? '?'} / ${user?.colony ? availableCorpses(user.colony) : '?'}); consume la accion`;
    case 'partial': return `Materializacion parcial de ${own(a.creatureId)}: ${techName(data, a.techniqueId)}`;
    case 'dodge': {
      const occ = st.sides.flatMap((s) => s.positions).find((p) => p.id === positionId)?.occupantUid;
      const streak = st.sides.flatMap((s) => s.combatants).find((c) => c.uid === occ)?.dodgeStreak ?? 0;
      return `Esquiva (${dodgeChance(streak)}% de exito)`;
    }
    case 'switch': return `Intercambio -> ${own(a.incomingId)}`;
    case 'withdraw': return 'Retirada voluntaria: dejar la posicion temporal vacia';
    case 'protect': return 'Protegerse con la criatura de ' + a.positionId;
    case 'wait': return 'Esperar';
    case 'dissipate_rain': return 'Disipar Llovizna (consume la acción)';
    case 'break_web': return 'Romper la telaraña (consume la acción)';
    case 'surrender': return 'Rendirse';
  }
}

function chooseTarget(data: GameData, st: BattleState, side: SideIndex, o: ActionOption, positionId: string): TargetDecl {
  if (o.targeting === 'all' || o.targetSide === 'self' || o.targetSide === 'side') return { kind: 'auto' };
  const foe: SideIndex = side === 0 ? 1 : 0;
  const positions = o.targetSide === 'ally' ? [...st.sides[side].positions] : [...st.sides[foe].positions, ...st.sides[side].positions];
  const label = (id: string) => {
    const p = positions.find((x) => x.id === id)!;
    return `${id} ${p.side === side ? '(tuya)' : '(rival)'}: ${p.occupantUid ? creatureName(st, p.occupantUid) : 'vacia'}`;
  };
  if (o.targeting === 'single') {
    positions.forEach((p, i) => console.log(`    ${i + 1}) ${label(p.id)}`));
    return { kind: 'position', positionId: positions[ask('  Objetivo:', positions.length) - 1]!.id };
  }
  // Multiobjetivo: criaturas distintas en orden, como maximo una por impacto
  const a = o.action;
  const t = a.kind === 'technique' || a.kind === 'partial' ? data.techniques.get(a.techniqueId) : undefined;
  const side0 = o.targetSide === 'ally' ? side : foe;
  const occupied = st.sides[side0].positions.filter((p) => p.occupantUid !== null);
  const pool = occupied.length > 0 ? occupied : st.sides[side0].positions;
  const user = a.kind === 'partial'
    ? st.sides[side].combatants.find((c) => c.creature.id === a.creatureId)
    : st.sides[side].combatants.find((c) => c.uid === st.sides[side].positions.find((p) => p.id === positionId)?.occupantUid);
  const horde = t?.override?.handler === 'horda' && user !== undefined;
  const corpses = horde ? usableCorpses(presentCorpses(user.colony, user.creature, a.kind === 'partial'), user.hp, user.maxHp, user.colony ? availableCorpses(user.colony) : 3) : 0;
  const hits = horde ? hordeHits(corpses) : t?.override?.distinctTargets ?? t?.power?.hits?.max ?? 1;
  if (t?.id === 'doble_impacto' || t?.id === 'azote_tentacular') {
    console.log('  1) Reparto fijo de dos impactos (puedes repetir objetivo)\n  2) Secuencia condicional (continuar tras derrotar al primero)');
    if (ask('  Reparto:', 2) === 1) {
      const ids: string[] = [];
      for (let i = 0; i < 2; i++) {
        pool.forEach((p, j) => console.log(`    ${j + 1}) ${label(p.id)}`));
        ids.push(pool[ask(`  Impacto ${i + 1}:`, pool.length) - 1]!.id);
      }
      return { kind: 'perHit', positionIds: ids };
    }
  }
  const max = Math.min(hits, pool.length);
  console.log(horde ? `  Horda: ${hits} impactos repartidos por igual entre las criaturas que elijas (maximo ${max}).` : `  Hasta ${max} objetivo${max === 1 ? '' : 's'} (uno por impacto como maximo), en orden.`);
  const seq: string[] = [];
  while (seq.length < max) {
    const remaining = pool.filter((p) => !seq.includes(p.id));
    remaining.forEach((p, i) => console.log(`    ${i + 1}) ${label(p.id)}`));
    const n = ask(`  Objetivo ${seq.length + 1}${seq.length > 0 ? ' (0 = terminar)' : ''}:`, remaining.length, seq.length > 0);
    if (n === 0) break;
    seq.push(remaining[n - 1]!.id);
  }
  if (horde) console.log(`  Reparto: ${hordeHitPlan(corpses, seq.length).join(' + ')}`);
  return { kind: 'sequence', positionIds: seq };
}

// Decision de colonia al empezar la ronda: mantener, materializar mas o todos. Reducir y Cambiar criatura son acciones de la posicion.
function askColony(data: GameData, st: BattleState, side: SideIndex, printed: boolean): ColonyChoice[] {
  const out: ColonyChoice[] = [];
  for (const c of st.sides[side].combatants) {
    if (!c.colony || c.location !== 'field') continue;
    const max = availableCorpses(c.colony);
    const cur = c.colony.materialized;
    if (!printed) printBoard(data, st, side, `colonia al empezar la ronda ${st.round + 1}`);
    printed = true;
    console.log(`\n  ${c.displayName} - ${cur} / ${max} cadaveres materializados`);
    if (max <= cur) {
      console.log('    (todos materializados)');
      continue;
    }
    console.log('    1) Mantener\n    2) Materializar mas cadaveres');
    console.log(`    3) Materializar todos (${max})`);
    console.log('    (Reducir materializacion y Cambiar criatura se eligen entre las acciones de la posicion)');
    const n = ask('  Colonia:', 3);
    if (n === 1) continue;
    if (n === 3) {
      out.push({ side, creatureId: c.creature.id, materializeCorpses: 'all' });
      continue;
    }
    let target = 0;
    while (target <= cur) {
      target = ask(`  Cadaveres materializados en total (${cur + 1}-${max}):`, max);
      if (target <= cur) console.log(`  Debe superar los ${cur} presentes.`);
    }
    out.push({ side, creatureId: c.creature.id, materializeCorpses: target });
  }
  return out;
}

export function humanPolicy(data: GameData): Policy {
  return {
    roundStart(view, side) {
      const s = view.sides[side];
      const colony: RoundStartDecision[] = askColony(data, view as BattleState, side, false);
      if (s.combatants.some(c => c.personal && c.location === 'field')) {
        const forms = availableForms(data, s);
        if (forms.length) {
          console.log('  1) Forma humana');
          forms.forEach((f, i) => console.log('  ' + (i + 2) + ') ' + data.capabilities.get(f)!.name));
          const n = ask('  Forma (0 = mantener):', forms.length + 1, true);
          if (n) colony.push({ side, form: n === 1 ? null : forms[n - 2]! });
        }
      }
      const reserves = s.combatants.filter((c) => c.location === 'intermedio' && c.hp > 0);
      const empty = s.positions.filter((p) => !p.personal && p.occupantUid === null);
      const canOpen = s.summoner.simultaneity === 'adept_temporary' && s.positions.filter(p => !p.personal).length < 2 && !s.adeptExhausted;
      if (reserves.length === 0 || (!canOpen && empty.length === 0)) return colony;
      printBoard(data, view as BattleState, side, `establecimiento de posiciones de la ronda ${view.round + 1}`);
      const where = canOpen ? 'abrir una segunda posicion temporal' : `ocupar ${empty[0]!.id}`;
      console.log(`  Puedes ${where} materializando una criatura completa:`);
      reserves.forEach((c, i) => console.log(`    ${i + 1}) ${c.displayName} ${statusLine(c, data)}`));
      const n = ask('  Criatura (0 = no):', reserves.length, true);
      if (n === 0) return colony;
      const choice: RoundStartChoice = { side, creatureId: reserves[n - 1]!.creature.id };
      const decisions: RoundStartDecision[] = [...colony, canOpen ? choice : { ...choice, positionId: empty[0]!.id }];
      return decisions;
    },
    declare(view, side, legal) {
      const st = view as BattleState;
      printBoard(data, st, side);
      const out: Declarations = {};
      for (const [pid, opts] of legal) {
        const occ = st.sides[side].positions.find((p) => p.id === pid)?.occupantUid;
        if (!occ && opts.length === 0) continue;
        console.log(`\n  ${pid}: ${occ ? creatureName(st, occ) : 'posicion vacia'}`);
        const ok = opts.filter((o) => o.legal);
        ok.forEach((o, i) => console.log(`    ${i + 1}) ${describe(data, st, pid, o)}${o.futile ? `  [aviso: ${o.futile}]` : ''}`));
        for (const o of opts.filter((x) => !x.legal)) console.log(`     -  ${describe(data, st, pid, o)}: no disponible (${o.reason}${o.ruleRef ? `; ${o.ruleRef}` : ''})`);
        const n = ask('  Accion:', ok.length, !occ);
        if (n === 0) continue;
        const o = ok[n - 1]!;
        let action: Action = o.action;
        if (action.kind === 'corpses' && o.corpseRange) action = { kind: 'corpses', count: ask(`  Cadaveres que quedan materializados (${o.corpseRange.min}-${o.corpseRange.max}):`, o.corpseRange.max) };
        if ((action.kind === 'technique' || action.kind === 'partial') && o.reason !== 'ejecucion de la carga') {
          const t = data.techniques.get(action.techniqueId);
          if (t) console.log(`    ${t.description}`);
          let choice: string | undefined;
          if (o.choices) {
            o.choices.forEach((c, i) => console.log(`    ${i + 1}) ${c}`));
            choice = o.choices[ask('  Opcion:', o.choices.length) - 1];
          }
          action = { ...action, target: chooseTarget(data, st, side, o, pid), ...(choice ? { choice } : {}) };
        }
        out[pid] = action;
      }
      return out;
    },
  };
}

export function askCorpses(st: BattleState, uid: string, max: number, suggested: number): number {
  console.log(`\n  ${creatureName(st, uid)} entra en combate: ${max} cadaveres disponibles (habitual: ${suggested}).`);
  return ask(`  Cadaveres a materializar (1-${max}):`, max);
}

export function askReplacement(st: BattleState, positionId: string, candidates: string[]): string {
  console.log(`\n  Reemplazo forzado en ${positionId}:`);
  candidates.forEach((u, i) => console.log(`    ${i + 1}) ${creatureName(st, u)}`));
  return candidates[ask('  Criatura:', candidates.length) - 1]!;
}

export function askOptionalSwitch(st: BattleState, uid: string, candidates: string[]): string | null {
  console.log(`\n  ${creatureName(st, uid)} puede retirarse voluntariamente y ser sustituida:`);
  candidates.forEach((u, i) => console.log(`    ${i + 1}) ${creatureName(st, u)}`));
  const n = ask('  Criatura (0 = quedarse):', candidates.length, true);
  return n === 0 ? null : candidates[n - 1]!;
}

export function askAdeptSustainRounds(summonerName: string): number {
  console.log(`\n  ${summonerName}: doble materializacion temporal de Adepto.`);
  return ask('  Rondas maximas para sostener la posicion temporal (1-30):', 30);
}
