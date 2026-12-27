import type { Combatant, BattleState } from '../model/battle.js';
import type { Technique } from '../../data/schema.js';
import type { EngineCtx } from '../pipeline/context.js';
import { emit } from '../log/events.js';

export const ARENA_FLAGS = ['penetrableGround', 'mineralGround', 'mineralMatter', 'vegetation', 'waterForWave', 'conductivePath', 'accessiblePath', 'mineralPath', 'groundContact', 'anchorSurface', 'existingGround', 'viableSeeds'] as const;
export type ArenaFlag = typeof ARENA_FLAGS[number];
export type ArenaFacts = Partial<Record<ArenaFlag, boolean>> & { freePoint?: string };
export interface ArenaConfig { global?: ArenaFacts; positions?: Record<string,ArenaFacts>; points?: Record<string,ArenaFacts> }
export interface ArenaRequirement { user?: ArenaFlag[][]; target?: ArenaFlag[][] }

export function factsAt(st: BattleState, c: Combatant): ArenaFacts {
  const a = st.config.arena;
  return { ...a?.global, ...a?.positions?.[c.positionId ?? ''], ...a?.points?.[c.spatialPoint ?? ''] };
}
export function arenaFailure(st: BattleState, c: Combatant, groups: ArenaFlag[][] | undefined): string | null {
  const f = factsAt(st, c);
  const unmet = groups?.find(g => !g.some(k => f[k] === true));
  return unmet ? `condición espacial no acreditada: ${unmet.join(' o ')}` : null;
}
export function freePointAt(st: BattleState, near: Combatant, user: Combatant): string | null {
  const point = factsAt(st, near).freePoint;
  if (!point || st.sides.some(s => s.combatants.some(c => c !== user && c.location === 'field' && (c.spatialPoint ?? c.positionId) === point))) return null;
  return point;
}
export function moveToPoint(ctx: EngineCtx, user: Combatant, point: string, source: string, cause?: number): void {
  const from = user.spatialPoint ?? user.positionId;
  user.spatialPoint = point;
  emit(ctx.st, { type: 'spatial_move', actor: user.uid, data: { from, to: point, technique: source }, cause, ruleRef: 'CANON-TECHNIQUES ' + source });
}
export function techniqueArenaFailure(st: BattleState, user: Combatant, t: Technique): string | null {
  const fail = arenaFailure(st, user, t.override?.arena?.user);
  if (fail) return fail;
  if (t.id === 'vinculo_mairahda_impulso_de_raices' && !freePointAt(st,user,user)) return 'no hay punto libre visible acreditado';
  return null;
}
