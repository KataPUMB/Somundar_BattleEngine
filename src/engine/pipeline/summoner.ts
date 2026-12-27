import type { GameData } from '../../data/schema.js';
import type { Combatant, SideState } from '../model/battle.js';
import { STAT_KEYS } from '../model/types.js';
import { createCombatant } from './combatant.js';

export function availableForms(data: GameData, side: SideState): string[] {
  return (side.summoner.equippedTechniques ?? []).filter(id => {
    const cap = data.capabilities.get(id);
    return cap?.kind === 'form' && side.combatants.some(c =>
      c.creature.speciesId === cap.sourceSpecies && c.creature.nv >= cap.level && c.hp > 0);
  });
}

export function setPersonalForm(data: GameData, side: SideState, c: Combatant, id: string | null): void {
  const s = side.summoner;
  const form = id ? data.capabilities.get(id) : null;
  if (id && (form?.kind !== 'form' || !availableForms(data, side).includes(id))) {
    throw new Error('Transformación no disponible: ' + id);
  }
  const ratio = c.hp / c.maxHp;
  for (const k of STAT_KEYS) {
    const bonus = form?.kind === 'form' ? form.bonuses[k] / 100 : 0;
    c.stable[k] = Math.max(1, Math.round(s.baseStats![k] * (1 + 3 * s.amplitude! / 400 + bonus)));
  }
  c.maxHp = c.stable.hp;
  c.hp = Math.max(1, Math.round(ratio * c.maxHp));
  c.creature.types = form?.kind === 'form' ? [...form.types] : [];
  const repertoire = form?.kind === 'form' ? form.repertoire : s.equippedTechniques ?? [];
  c.creature.equippedTechniques = repertoire.filter(t => data.capabilities.get(t)?.kind === 'technique');
  c.personalPassives = repertoire.filter(t => data.capabilities.get(t)?.kind === 'passive');
  c.creature.form = id ?? undefined;
  s.activeForm = id;
}

export function createPersonal(data: GameData, side: SideState): Combatant {
  const s = side.summoner;
  const c = createCombatant(side.index, {
    id: '@summoner', nickname: s.name, speciesId: '@human', types: [], nv: s.amplitude!, externalWeapon: s.externalWeapon,
    baseStatsNV50: s.baseStats!, fortaleza: {}, orientations: [], equippedTechniques: [],
    equippedManifestations: [], persistentStatuses: [],
  });
  c.uid = 'summoner:' + side.index;
  c.personal = true;
  setPersonalForm(data, side, c, s.activeForm ?? null);
  return c;
}
