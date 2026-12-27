// Balance de la colonia de Holomicor (GAP-HOLOMICOR-COLONY). Todos los numeros de ajuste viven aqui.
import type { ColonyState } from '../model/battle.js';
import type { HordeCorpse } from '../model/types.js';

// La Vitalidad es compartida e independiente del numero de cuerpos.

/** Tope de impactos totales de una Horda */
export const HORDE_MAX_HITS = 13;

/** Modificador de dano de cada golpe de cadaver (en % sobre M) */
export const HORDE_CORPSE_DAMAGE_PCT = 0;

/** Cadaveres que se suponen cuando la instancia no declara totalCorpseCount (comportamiento anterior: 3 golpes) */
export const HORDE_DEFAULT_CORPSES = 3;

const asCount = (n: number | undefined, fallback: number): number => (n !== undefined && Number.isFinite(n) ? Math.max(1, Math.floor(n)) : fallback);

export function holomicorHpMultiplier(totalCorpseCount?: number): number {
  return 1;
}

export function availableCorpses(c: ColonyState): number {
  return Math.max(0, c.total - c.destroyed);
}

export interface ColonyConfig {
  totalCorpseCount?: number;
  initialMaterializedCorpseCount?: number;
  destroyedCorpseCount?: number;
}

export function createColony(c: ColonyConfig): ColonyState | null {
  if (c.totalCorpseCount === undefined) return null;
  const total = asCount(c.totalCorpseCount, 1);
  const destroyed = Math.min(total - 1, Math.max(0, Math.floor(c.destroyedCorpseCount ?? 0)));
  return { total, destroyed, materialized: 0 };
}

/** Cuerpos con los que entra en combate: los pedidos o, por defecto, los de la configuracion */
export function entryCorpses(colony: ColonyState, config: ColonyConfig, requested?: number): number {
  const max = availableCorpses(colony);
  const wanted = requested ?? config.initialMaterializedCorpseCount ?? max;
  return Number.isFinite(wanted) ? Math.min(max, Math.max(1, Math.floor(wanted))) : max;
}

/** Cuerpos presentes para Horda; la Materializacion parcial no altera la colonia y usa el numero habitual */
export function presentCorpses(colony: ColonyState | null, config: ColonyConfig, partial: boolean): number {
  if (!colony) return HORDE_DEFAULT_CORPSES;
  return partial || colony.materialized < 1 ? entryCorpses(colony, config) : Math.min(colony.materialized, availableCorpses(colony));
}

/** Cuerpos en orden de materializacion: cada grupo se repite `count` veces (1 por defecto) */
export function hordeBodies<T extends Pick<HordeCorpse, 'count'>>(horde: readonly T[]): T[] {
  return horde.flatMap((h) => Array.from({ length: Math.max(1, Math.floor(h.count ?? 1)) }, () => h));
}

export function hasExplicitComposition(horde: readonly Pick<HordeCorpse, 'count'>[]): boolean {
  return horde.some((h) => h.count !== undefined);
}

/** Impactos totales de Horda con `corpses` cuerpos presentes (un cuerpo, un golpe; maximo 13 en total) */
export function hordeHits(corpses: number): number {
  if (!Number.isFinite(corpses) || corpses < 1) return 0;
  const c = Math.floor(corpses);
  if (c < 3) return 0;
  return Math.min(HORDE_MAX_HITS, c);
}

/** Reparte los impactos totales por igual entre los objetivos; si no es exacto, los primeros reciben uno mas (13 -> 7 + 6) */
export function hordeHitPlan(corpses: number, targets: number): number[] {
  const total = hordeHits(corpses);
  if (!Number.isFinite(targets) || total < 1 || targets < 1) return [];
  const t = Math.floor(targets);
  const base = Math.floor(total / t);
  const extra = total % t;
  return Array.from({ length: t }, (_, i) => base + (i < extra ? 1 : 0));
}

/** Reparto provisional de la Vitalidad compartida entre cuerpos no destruidos. */
export function usableCorpses(present: number, hp: number, maxHp: number, available = present): number {
  return Math.min(present, Math.ceil(available * Math.max(0, Math.min(1, hp / maxHp))));
}
