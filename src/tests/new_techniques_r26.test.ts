import { test } from 'node:test';
import assert from 'node:assert/strict';
import { techniqueAvailability } from '../engine/effects/availability.js';
import { creature, eventsOf, loadData, round, setup, start, summoner, uid, FLAT_STATS } from './helpers.js';
import type { Action, Declarations } from '../engine/model/battle.js';
const data = loadData();
const ids = ['barrido_de_cola','garra_hendiente','mordisco_profundo','puno_cruzado','golpe_circular','barrido_de_ala','doble_impacto','azote_tentacular','empapar','pua','pedrada','corte_viento','estatica','resplandor','tinieblas','bala_arcana','arrollar','barrido_de_cornamenta','choque_acorazado'];
const idle: Action = {kind:'technique', techniqueId:'enfado', target:{kind:'auto'}};
const tank = {...FLAT_STATS, hp:5000, spe:50};
function fixture(id:string, two=true, firstHp?:number) {
  const a = creature('a',{equippedTechniques:[id],baseStatsNV50:{...tank,spe:200,def:200}});
  const b = creature('b',{equippedTechniques:['enfado'],baseStatsNV50:tank,hpCurrent:firstHp});
  const c = creature('c',{equippedTechniques:['enfado'],baseStatsNV50:tank});
  return start(data,setup(summoner('a','iniciado'),[a]),setup(summoner('b',two?'invocador':'iniciado'),two?[b,c]:[b],two?['b','c']:['b']));
}
function act(id:string, target: Extract<Action,{kind:'technique'}>['target'], two=true, firstHp?:number) {
  const decls:Declarations={S0P0:{kind:'technique',techniqueId:id,target},S1P0:idle};
  if(two) decls.S1P1=idle;
  return eventsOf(round(data,fixture(id,two,firstHp),decls),'damage').filter(e=>e.actor===uid(0,'a'));
}
test('r26: 19 tecnicas disponibles en strict',()=>{
  for(const id of ids) assert.equal(techniqueAvailability(data.techniques.get(id)!,'strict').executable,true,id);
});
for(const id of ['arrollar','barrido_de_cornamenta']) {
  test(`${id}: un impacto por posición, hasta dos posiciones`,()=>{
    const hits=act(id,{kind:'sequence',positionIds:['S1P0','S1P1']});
    assert.deepEqual(hits.map(e=>e.targets![0]),[uid(1,'b'),uid(1,'c')]);
    assert.equal(act(id,{kind:'position',positionId:'S1P0'},false).length,1);
    assert.throws(()=>act(id,{kind:'perHit',positionIds:['S1P0','S1P0']}),/distintas/);
    assert.throws(()=>act(id,{kind:'sequence',positionIds:['S1P0','S1P1','S0P0']}),/distintas/);
    assert.deepEqual(act(id,{kind:'sequence',positionIds:['S1P0','S1P1']},true,1).map(e=>e.targets![0]),[uid(1,'b'),uid(1,'c')]);
  });
}
test('Barrido de cola golpea a ambos rivales; Mordisco profundo y Corte Viento solo al elegido',()=>{
  assert.deepEqual(act('barrido_de_cola',{kind:'auto'}).map(e=>e.targets![0]),[uid(1,'b'),uid(1,'c')]);
  for(const id of ['mordisco_profundo','corte_viento']) assert.deepEqual(act(id,{kind:'position',positionId:'S1P1'}).map(e=>e.targets![0]),[uid(1,'c')]);
});
for(const id of ['doble_impacto','azote_tentacular']) test(`${id}: dos impactos concentrables o distribuibles`,()=>{
  assert.deepEqual(act(id,{kind:'perHit',positionIds:['S1P0','S1P1']}).map(e=>e.targets![0]),[uid(1,'b'),uid(1,'c')]);
  assert.deepEqual(act(id,{kind:'perHit',positionIds:['S1P0','S1P0']}).map(e=>e.targets![0]),[uid(1,'b'),uid(1,'b')]);
});
test('Choque acorazado usa Defensa del atacante',()=>{
  const e=act('choque_acorazado',{kind:'position',positionId:'S1P0'},false)[0]!;
  assert.equal(e.data!.attack,200);
});
