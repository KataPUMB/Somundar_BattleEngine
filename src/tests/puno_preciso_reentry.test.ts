import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createBattle } from '../engine/pipeline/battle.js';
import { combatant, type Controllers } from '../engine/pipeline/context.js';
import type { Action, BattleConfig, Declarations } from '../engine/model/battle.js';
import type { SideSetupInput } from '../engine/model/types.js';
import { DATA_DIR, loadData, round } from './helpers.js';

const data = loadData();
const at = (techniqueId: string, positionId: string): Action => ({kind:'technique', techniqueId, target:{kind:'position',positionId}});
const auto = (techniqueId: string): Action => ({kind:'technique',techniqueId,target:{kind:'auto'}});
const actions = (a:Action,b:Action,c:Action,d?:Action): Declarations => ({S0P0:a,S0P1:b,S1P0:c,...(d?{S1P1:d}:{})});
const G = '0:adriano_gutula', M = '0:adriano_mota', B = '0:adriano_brumarina';
const load = (file:string) => {
  const s = JSON.parse(readFileSync(resolve(DATA_DIR,'../scenarios/universidad parte 2',file),'utf8')) as {sides:[SideSetupInput,SideSetupInput], seed:number, config:Partial<BattleConfig>};
  return createBattle(data,s.sides,{seed:s.seed,config:s.config});
};
const controller = (replacements:Record<string,string>):Controllers => ({
  chooseReplacement(st,side,pos,candidates) { return replacements[`${st.round}:${pos}`] ?? candidates[0]!; },
  chooseOptionalSwitch(st,actor,candidates) { return actor === M ? (st.round === 2 ? G : B) : null; },
});

function checkReturn(st:ReturnType<typeof load>, r:number) {
  const g = combatant(st,G);
  assert.equal(g.positionId,'S0P1');
  assert.ok(st.log.some(e=>e.round===r && e.type==='self_switch' && e.actor===G && e.data?.source==='descarga_de_presion'));
  assert.ok(st.log.some(e=>e.round===r && e.type==='self_switch' && e.actor===B && e.data?.incoming===G));
  assert.equal(g.turnsSinceEntry,0,'la nueva entrada no ha tenido turno habilitado');
}
function checkFlinch(st:ReturnType<typeof load>, r:number, target:string) {
  assert.ok(st.log.some(e=>e.round===r && e.type==='damage' && e.actor===G && e.targets?.includes(target) && e.data?.technique==='puno_preciso'));
  assert.ok(st.log.some(e=>e.round===r && e.type==='flinch' && e.targets?.includes(target)));
  assert.ok(st.log.some(e=>e.round===r && e.type==='action_failed' && e.actor===target && String(e.data?.reason).includes('retrocede')));
  assert.ok(!st.log.some(e=>e.round===r && e.type==='technique' && e.actor===target));
}

test('DEC-066: Lerio, reproducción de las rondas 1-4; Dracendra no ejecuta Ariete y Mota sobrevive',()=>{
  let st=load('Univ_capitulo_85_adriano_vs_lerio.json');
  const ctrl=controller({'1:S0P0':G,'3:S1P0':'1:lerio_dracendra'});
  st=round(data,st,actions(auto('llamarada'),at('rebufo','S1P0'),at('chorro_a_reaccion','S0P0'),auto('puas_cargadas')),[],ctrl);
  st=round(data,st,actions(at('puno_preciso','S1P0'),auto('lluvia_propia'),at('chorro_a_reaccion','S0P1'),at('salto_estatico','S0P1')),[],ctrl);
  st=round(data,st,actions(at('descarga_de_presion','S1P0'),at('corrientes_cambiantes','S1P0'),at('gelifraccion','S0P1'),at('salto_estatico','S0P0')),[],ctrl);
  checkReturn(st,3);
  st=round(data,st,actions(at('desorientar','S1P0'),at('puno_preciso','S1P0'),at('ariete_draconico','S0P0'),at('salto_estatico','S0P1')),[],ctrl);
  checkFlinch(st,4,'1:lerio_dracendra');
  assert.equal(combatant(st,M).hp,453);
});

test('DEC-066: Darío, reproducción de las rondas 1-5; Zanolah no ejecuta Salva radiante',()=>{
  let st=load('Univ_capitulo_84_adriano_vs_dario.json');
  const ctrl=controller({'1:S1P1':'1:dario_zanolah','1:S0P0':M,'2:S1P1':'1:dario_torvalan','3:S1P0':'1:dario_zanolah'});
  st=round(data,st,actions(at('ariete_draconico','S1P1'),at('rebufo','S1P0'),at('muralla_quebrada','S0P0'),at('rastro','S0P1')),[],ctrl);
  st=round(data,st,actions(at('rebufo','S1P0'),at('puno_preciso','S1P0'),auto('barrido_de_cola'),at('corrientes_cambiantes','S0P1')),[],ctrl);
  st=round(data,st,actions(at('puno_preciso','S1P0'),auto('lluvia_propia'),at('muralla_quebrada','S0P0'),at('arco_electrico','S0P1')),[],ctrl);
  st=round(data,st,actions(at('descarga_de_presion','S1P1'),at('corrientes_cambiantes','S1P1'),at('corrientes_cambiantes','S0P0'),at('arco_electrico','S0P1')),[],ctrl);
  checkReturn(st,4);
  st=round(data,st,actions(at('rebufo','S1P0'),at('puno_preciso','S1P0'),{kind:'technique',techniqueId:'salva_radiante',target:{kind:'sequence',positionIds:['S0P0','S0P1']}}),[],ctrl);
  checkFlinch(st,5,'1:dario_zanolah');
});
