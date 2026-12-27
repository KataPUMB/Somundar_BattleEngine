import type { Combatant } from '../model/battle.js';
import type { Technique } from '../../data/schema.js';
import { clampStage } from './stats.js';
import { emit } from '../log/events.js';
import type { EngineCtx } from '../pipeline/context.js';
export const SOUND_TECHNIQUES: ReadonlySet<string> = new Set(['canto_final','vinculo_torvalan_estampido_sonico','vinculo_archelia_rugido_de_valor']);
export const SHADOW_FORM = 'vinculo_umbrafen_forma_ascension_de_las_sombras';
export const LIGHTNING_FORM = 'vinculo_kerauli_forma_ascension_del_relampago';
export const DELAYED_STRIKE = 'vinculo_tamegona_deslizamiento_terrestre';
export function silenced(c: Combatant, t: Technique): boolean {
  return SOUND_TECHNIQUES.has(t.id) && c.marks.some(m => m.params.tag === 'sound_silence');
}
export function breakWeb(ctx: EngineCtx,c: Combatant): boolean {
  const mark = c.marks.find(m => m.kind === 'temp_stage' && m.params.tag === 'web');
  if (!mark) return false;
  const from = c.stages.spe;
  c.stages.spe = clampStage(from - Number(mark.params.applied ?? 0));
  c.marks = c.marks.filter(m => m !== mark);
  emit(ctx.st, {type:'web_broken',actor:c.uid,data:{source:mark.source,from,to:c.stages.spe},ruleRef:'CANON-TECHNIQUES Telaraña'});
  return true;
}

export function refreshBondRain(ctx: EngineCtx): void {
 const e = ctx.st.environment;
 if (e?.id !== 'llovizna' || !e.sourceUid) return;
 const source = ctx.st.sides.flatMap(s=>s.combatants).find(c=>c.uid===e.sourceUid);
 if (source?.personal && (source.location !== 'field' || !ctx.st.sides[source.side].combatants.some(c=>c.creature.speciesId==='pelagon' && c.hp>0 && c.creature.nv>=60 && c.location!=='defeated'))) {
  ctx.st.environment=null; emit(ctx.st,{type:'environment_cleared',data:{environment:'llovizna',reason:'fuente no disponible'},ruleRef:'CANON-TECHNIQUES Invocar lluvia'});
 }
}
