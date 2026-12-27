import { techniqueArenaFailure } from '../rules/arena.js';
import { hasBondSource } from '../../data/schema.js';
import type { Technique } from '../../data/schema.js';
import type { Action, BattleState, Combatant, Position, TargetDecl } from '../model/battle.js';
import { techniqueAvailability } from '../effects/availability.js';
import { auraOps, evalCondition, marksOf } from '../effects/runtime.js';
import { allPositions, combatant, findPosition, sideOf, type EngineCtx } from '../pipeline/context.js';
import { isViableReserve, restrictionActive } from '../pipeline/combatant.js';
import { withdrawBlocker } from '../pipeline/lifecycle.js';
import { hordeBodies, presentCorpses, usableCorpses, availableCorpses } from '../rules/horde.js';

export interface ActionOption {
  action: Action;
  legal: boolean;
  reason?: string;
  ruleRef?: string;
  targetPositions?: string[];
  targeting?: Technique['targeting'];
  targetSide?: 'self' | 'ally' | 'side' | 'any';
  choices?: string[];
  distinctTargets?: number;
  /** legal pero fallara con seguridad al resolverse (p. ej. Puno preciso fuera del primer turno) */
  futile?: string;
  /** cantidades validas de cuerpos materializados que puede dejar la accion `corpses` */
  corpseRange?: { min: number; max: number };
}

function activeBonds(st: BattleState, side: 0 | 1): number {
  return sideOf(st, side).positions.filter((p) => !p.personal && (p.occupantUid !== null || p.partialUid !== null)).length;
}

// Restricciones propias de la tecnica y del usuario que la hacen ilegal (14.3)
export function techniqueBlockReason(ctx: EngineCtx, user: Combatant, t: Technique, partial: boolean): string | null {
  const a = techniqueAvailability(t, ctx.st.config.effectsMode);
  if (!a.executable) return a.reason ?? 'tecnica no ejecutable';
  const ov = t.override;
  const arena = techniqueArenaFailure(ctx.st, user, t);
  if (arena) return arena;
  if (ov?.requiresInstinct && !user.creature.instinct) return 'la criatura no tiene fijada su aptitud (instinct)';
  if (user.personal && !user.creature.equippedTechniques.includes(t.id)) return 'técnica ajena a la forma actual';
  const capability = ctx.data.capabilities.get(t.id);
  if (user.personal && capability && !sideOf(ctx.st, user.side).combatants.some(c =>
    hasBondSource(capability, c.creature.speciesId) && c.creature.nv >= capability.level && c.hp > 0)) return 'fuente del vínculo derrotada';
  if (!partial) {
    const dis = restrictionActive(user, 'no_same_technique_consecutive');
    if (dis && user.lastTurnTechniqueId === t.id) return `${dis}: no puede repetir la tecnica del turno anterior (24.8)`;
    if (ov?.noConsecutiveUse && user.lastTurnTechniqueId === t.id) return 'no puede usarse dos turnos consecutivos';
  }
  if (marksOf(user, 'technique_lock').some((m) => m.params.techniqueId === t.id)) return 'bloqueada hasta retirarse y entrar de nuevo';
  const typeLock = marksOf(user, 'type_lock').find((m) => m.params.type === t.type && m.expires.kind === 'end_of_round' && ctx.st.round === m.expires.round);
  if (typeLock) return `no puede usar tecnicas de tipo ${t.type} este turno (${typeLock.source})`;
  if (ov?.usableIf && !evalCondition(ctx, ov.usableIf, { subject: user, user, technique: t })) return 'no se cumple su condicion de uso';
  if (!partial && user.committedTechnique !== null && user.committedTechnique !== t.id) {
    const commit = auraOps(ctx, user, 'commitFirstTechnique', { subject: user }).find((x) => x.carrier === user);
    if (commit) return `${commit.source}: solo puede repetir ${user.committedTechnique} mientras permanezca en campo`;
  }
  if (ov?.handler === 'horda') {
    const horde = hordeBodies(user.creature.horde ?? []);
    const needed = 3;
    if (usableCorpses(presentCorpses(user.colony, user.creature, partial), user.hp, user.maxHp, user.colony ? availableCorpses(user.colony) : 3) < needed) return "Horda requiere tres cuerpos utilizables";
    const valid = horde.length >= needed && horde.every((h) => {
      const ct = ctx.data.techniques.get(h.techniqueId);
      return ct?.category === 'anatomical' && ct.class === 'physical' && typeof ct.power?.perHit === 'number';
    });
    if (!valid) return `Horda requiere ${needed} descriptores de cadaver con una tecnica anatomica fisica (creature.horde, GAP-HORDA)`;
  }
  return null;
}

function techniqueOption(ctx: EngineCtx, user: Combatant, tid: string, partial: boolean): ActionOption {
  const t = ctx.data.techniques.get(tid);
  const base = partial
    ? { kind: 'partial' as const, creatureId: user.creature.id, techniqueId: tid, target: { kind: 'auto' } as TargetDecl }
    : { kind: 'technique' as const, techniqueId: tid, target: { kind: 'auto' } as TargetDecl };
  if (!t) return { action: base, legal: false, reason: 'tecnica desconocida' };
  const side: NonNullable<ActionOption['targetSide']> = t.override?.targetSide ?? 'any';
  const targetPositions = side === 'ally' ? sideOf(ctx.st, user.side).positions.map((p) => p.id) : allPositions(ctx.st).map((p) => p.id);
  const info = { targeting: t.override?.declareAs ?? t.targeting, targetSide: side, targetPositions, choices: t.override?.choices, distinctTargets: t.override?.distinctTargets };
  const blocked = techniqueBlockReason(ctx, user, t, partial);
  if (blocked) return { action: base, legal: false, reason: blocked, ruleRef: 'CANON-MECHANICS 14.3', ...info };
  const fails = (t.override?.effects ?? []).find((e) => e.trigger === 'on_use' && e.ops.some((o) => o.op === 'failTechnique') && evalCondition(ctx, e.condition, { subject: user, user, technique: t, partial }));
  if (fails) return { action: base, legal: true, futile: `fallara al usarse${fails.ruleRef ? ` (${fails.ruleRef})` : ''}`, ...info };
  return { action: base, legal: true, ...info };
}

export function legalActions(ctx: EngineCtx, positionId: string): ActionOption[] {
  const st = ctx.st;
  const pos = findPosition(st, positionId);
  if (!pos) return [];
  const side = sideOf(st, pos.side);
  const out: ActionOption[] = [];

  if (pos.occupantUid) {
    const user = combatant(st, pos.occupantUid);
    if (user.charging) {
      out.push({ action: { kind: 'technique', techniqueId: user.charging.techniqueId, target: user.charging.target }, legal: true, reason: 'ejecucion de la carga', ruleRef: 'CANON-MECHANICS 19.5 / GAP-CHARGE-ACTIONS' });
    } else {
      for (const tid of user.creature.equippedTechniques) out.push(techniqueOption(ctx, user, tid, false));
      if (user.marks.some(m => m.kind === 'temp_stage' && m.params.tag === 'web')) out.push({action:{kind:'break_web'},legal:true,ruleRef:'CANON-TECHNIQUES Telaraña'});
      if (user.personal && st.environment?.id === 'llovizna' && st.environment.sourceUid === user.uid) out.push({action:{kind:'dissipate_rain'},legal:true,ruleRef:'CANON-TECHNIQUES Invocar lluvia'});
      if (user.personal) out.push({ action: { kind: 'wait' }, legal: true, futile: 'sin acción personal', ruleRef: 'CANON-MECHANICS 38.5' });
      else out.push({ action: { kind: 'dodge' }, legal: true, ruleRef: 'CANON-MECHANICS 17' });
    }
    if (user.personal && !user.charging) {
      for (const position of side.positions) {
        if (!position.personal) {
          out.push({ action: { kind: 'protect', positionId: position.id }, legal: true, ruleRef: 'CANON-MECHANICS 38.9' });
        }
      }
    }
    if (user.personal) return [...out, { action: { kind: 'surrender' }, legal: true, ruleRef: '26.3' }];
    const blocker = withdrawBlocker(user, true);
    if (pos.temporary) {
      const action: Action = { kind: 'withdraw' };
      if (blocker) out.push({ action, legal: false, reason: `${blocker}: no puede retirarse voluntariamente`, ruleRef: 'CANON-MECHANICS 24.5 / GAP-ADEPT-SUSTAIN' });
      else out.push({ action, legal: true, ruleRef: 'CANON-MECHANICS 16 / GAP-ADEPT-SUSTAIN' });
    }
    // Retirada parcial de la colonia: misma regla que la Retirada voluntaria (consume la accion, la bloquean sus restricciones)
    if (user.colony && user.colony.materialized > 1) {
      const action: Action = { kind: 'corpses', count: 1 };
      const corpseRange = { min: 1, max: user.colony.materialized - 1 };
      if (blocker) out.push({ action, legal: false, reason: `${blocker}: no puede retirarse voluntariamente`, ruleRef: 'CANON-MECHANICS 24.5 / GAP-COLONY-MATERIALIZATION', corpseRange });
      else out.push({ action, legal: true, ruleRef: 'CANON-MECHANICS 16 / GAP-COLONY-MATERIALIZATION', corpseRange });
    }
    for (const c of side.combatants) {
      if (c.uid === user.uid || c.location === 'field') continue;
      const action: Action = { kind: 'switch', incomingId: c.creature.id };
      if (!isViableReserve(c)) out.push({ action, legal: false, reason: 'no es una reserva viable', ruleRef: 'CANON-MECHANICS 26.1' });
      else if (blocker) out.push({ action, legal: false, reason: `${blocker}: no puede retirarse voluntariamente`, ruleRef: 'CANON-MECHANICS 24.5' });
      else out.push({ action, legal: true, ruleRef: 'CANON-MECHANICS 16' });
    }
  } else if (!pos.personal && side.summoner.partialMaterialization && activeBonds(st, pos.side) < 2) {
    for (const c of side.combatants) {
      if (!isViableReserve(c)) continue;
      for (const tid of c.creature.equippedTechniques) out.push(techniqueOption(ctx, c, tid, true));
    }
  }
  if (pos.occupantUid || out.length > 0) out.push({ action: { kind: 'surrender' }, legal: true, ruleRef: 'CANON-MECHANICS 26.3' });
  return out;
}

function sameOption(opt: Action, a: Action): boolean {
  if (opt.kind !== a.kind) return false;
  switch (a.kind) {
    case 'technique':
      return opt.kind === 'technique' && opt.techniqueId === a.techniqueId;
    case 'partial':
      return opt.kind === 'partial' && opt.techniqueId === a.techniqueId && opt.creatureId === a.creatureId;
    case 'protect': return opt.kind === 'protect' && opt.positionId === a.positionId;
    case 'switch':
      return opt.kind === 'switch' && opt.incomingId === a.incomingId;
    case 'withdraw':
      return opt.kind === 'withdraw';
    case 'corpses':
      return opt.kind === 'corpses';
    default:
      return true;
  }
}

function validateTarget(ctx: EngineCtx, t: Technique, target: TargetDecl, ownSide: 0 | 1): string | null {
  const side = t.override?.targetSide;
  if (side === 'self' || side === 'side') return null;
  const pos = (id: string) => findPosition(ctx.st, id);
  const okPos = (id: string) => !!pos(id) && (side !== 'ally' || pos(id)!.side === ownSide);
  if (t.override?.distinctTargets !== undefined) {
    const ids = target.kind === 'position' ? [target.positionId] : target.kind === 'auto' ? [] : target.positionIds;
    if (ids.length < 1 || ids.length > t.override.distinctTargets || new Set(ids).size !== ids.length || !ids.every(okPos)) {
      return `requiere de una a ${t.override.distinctTargets} posiciones distintas y existentes`;
    }
    return null;
  }
  switch (t.override?.declareAs ?? t.targeting) {
    case 'single':
      return target.kind === 'position' && okPos(target.positionId) ? null : side === 'ally' ? 'requiere una posicion aliada' : 'Objetivo unico requiere una posicion existente';
    case 'multi':
      if (target.kind === 'position') return okPos(target.positionId) ? null : 'posicion inexistente';
      if (target.kind === 'sequence' || target.kind === 'perHit') {
        return target.positionIds.length > 0 && target.positionIds.every(okPos) ? null : 'reparto con posiciones inexistentes o vacio';
      }
      return 'Multiobjetivo requiere posicion, secuencia o reparto';
    case 'all':
      return target.kind === 'auto' ? null : 'A todos no elige objetivos';
  }
}

export function validateDeclaration(ctx: EngineCtx, positionId: string, action: Action): string | null {
  const opts = legalActions(ctx, positionId);
  const match = opts.find((o) => sameOption(o.action, action));
  if (!match) return 'accion no disponible en esta posicion';
  if (!match.legal) return match.reason ?? 'accion ilegal';
  if (action.kind === 'corpses') {
    const r = match.corpseRange;
    if (!r || !Number.isInteger(action.count) || action.count < r.min || action.count > r.max) return `cadaveres a mantener: entero entre ${r?.min ?? 1} y ${r?.max ?? 1}`;
    return null;
  }
  if (action.kind === 'technique' || action.kind === 'partial') {
    const pos = findPosition(ctx.st, positionId)!;
    if (action.kind === 'technique' && pos.occupantUid && combatant(ctx.st, pos.occupantUid).charging) return null;
    const t = ctx.data.techniques.get(action.techniqueId);
    if (!t) return 'tecnica desconocida';
    const choices = t.override?.choices;
    if (choices && !choices.includes(action.choice ?? '')) return `debe elegir una opcion: ${choices.join(', ')}`;
    return validateTarget(ctx, t, action.target, pos.side);
  }
  return null;
}

export function positionsNeedingDeclaration(st: BattleState): Position[] {
  return allPositions(st).filter((p) => p.occupantUid !== null);
}
