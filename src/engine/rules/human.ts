import type { StatBlock } from '../model/types.js';

/** CANON-MECHANICS 38.6: referencia de adulto corriente, sin Despertar. */
export const ORDINARY_HUMAN_STATS: Readonly<StatBlock> = Object.freeze({ hp: 60, atk: 20, matk: 0, def: 10, mdef: 10, spe: 25 });
export function isOrdinaryHuman(id: string): boolean { return ['humano', 'humano_comun', '@human', 'human'].includes(id); }
