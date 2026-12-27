import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ORDINARY_HUMAN_STATS } from '../engine/rules/human.js';
import { resolveCreature } from '../engine/legality/species.js';
import { hordeHits, usableCorpses } from '../engine/rules/horde.js';
import { combatant } from '../engine/pipeline/context.js';
import { validatePreparation } from '../engine/legality/preparation.js';
import { creature, eventsOf, loadData, round, setup, start, summoner, uid, FLAT_STATS } from './helpers.js';
const data=loadData();
const S=(id:string)=>summoner(id,'invocador',{amplitude:null});
const wall=(id:string)=>creature(id,{types:['tierra'],baseStatsNV50:{...FLAT_STATS,hp:100000,def:1000},equippedTechniques:['enfado']});
const at=(techniqueId:string,positionId:string)=>({kind:'technique' as const,techniqueId,target:{kind:'position' as const,positionId}});
const self=(techniqueId:string)=>({kind:'technique' as const,techniqueId,target:{kind:'auto' as const}});
test('Horda limita a 13 y escala con cuerpos utilizables',()=>{
 assert.deepEqual([1,2,3,5,10,30,100,10000].map(hordeHits),[0,0,3,5,10,13,13,13]);
 assert.equal(usableCorpses(5,150,300,5),3);
});
test('Somícor con 5 cuerpos: Horda real de 5 golpes; Holómicor de 500: 13',()=>{
 for(const [speciesId,nv,total] of [['somicor',25,5],['somicor',25,13],['holomicor',50,500]] as const){
  const c=creature('h',{speciesId,nv,types:['oscuridad','planta'],totalCorpseCount:total,horde:[{speciesId:'lobo',atkNV50:100,techniqueId:'aranazo',count:total}],equippedTechniques:['horda']});
  const a=setup(S('a'),[c]);assert.deepEqual(validatePreparation(a,data).filter(x=>x.severity==='error'),[]);
  const st=round(data,start(data,a,setup(S('b'),[wall('w')])),{S0P0:at('horda','S1P0'),S1P0:self('enfado')});
  assert.equal(eventsOf(st,'damage').filter(e=>e.actor===uid(0,'h')).length,hordeHits(total));
 }
});
test('Regeneración recupera cuerpos inutilizados sin reconstruir destruidos',()=>{
 const c=creature('h',{speciesId:'holomicor',nv:50,types:['oscuridad','planta'],totalCorpseCount:10,destroyedCorpseCount:2,hpCurrent:150,equippedTechniques:['regeneracion_micelial']});
 const st=round(data,start(data,setup(S('a'),[c]),setup(S('b'),[wall('w')])),{S0P0:self('regeneracion_micelial'),S1P0:self('enfado')});
 const h=combatant(st,uid(0,'h'));assert.equal(h.hp,h.maxHp);assert.equal(h.colony!.destroyed,2);assert.equal(usableCorpses(h.colony!.materialized,h.hp,h.maxHp,8),8);
});
test('Infección no acumula ni renueva el bloqueo; afecta a ambos enemigos',()=>{
 const c=creature('h',{speciesId:'holomicor',nv:50,types:['oscuridad','planta'],equippedTechniques:['infeccion']});
 let st=start(data,setup(S('a'),[c]),setup(S('b'),[wall('w'),wall('v'),wall('r')],['w','v']));
 for(let i=0;i<2;i++)st=round(data,st,{S0P0:self('infeccion'),S1P0:self('enfado'),S1P1:self('enfado')});
 for(const id of ['w','v']){const x=combatant(st,uid(1,id));assert.equal(x.marks.filter(m=>m.source==='infeccion'&&m.kind==='periodic').length,1);assert.equal(x.marks.filter(m=>m.kind==='no_withdraw').length,0);assert.equal(x.hp,75000);}
 st=round(data,st,{S0P0:self('infeccion'),S1P0:{kind:'switch',incomingId:'r'},S1P1:self('enfado')});
 assert.equal(combatant(st,uid(1,'w')).marks.length,0);
 assert.equal(combatant(st,uid(1,'v')).hp,62500);
});
test('Llamarada conserva PB70 sin efectos secundarios',()=>{const t=data.techniques.get('llamarada')!;assert.equal(t.power!.perHit,70);assert.deepEqual(t.override!.effects,[]);});

test('Ola primordial, Hipercán y Carga de las Valquirias golpean a todos los enemigos',()=>{
 for(const techniqueId of ['ola_primordial','hipercan','carga_de_las_valquirias']){
  const speciesId = ({ola_primordial:'thaumarion', hipercan:'delphyreon', carga_de_las_valquirias:'keraunippos'} as Record<string,string>)[techniqueId]!;
  const c=creature('a',{speciesId,types:data.species.get(speciesId)!.types!,equippedTechniques:[techniqueId]});
  const st=round(data,start(data,setup(S('a'),[c]),setup(S('b'),[wall('w'),wall('v')],['w','v'])),{S0P0:self(techniqueId),S1P0:self('enfado'),S1P1:self('enfado')});
  assert.equal(eventsOf(st,'damage').filter(e=>e.actor===uid(0,'a')).length,2);
 }
});
test('Mazazo primordial usa el mayor valor defensivo, no el Ataque',()=>{
 const c=creature('a',{speciesId:'ouregon',types:data.species.get('ouregon')!.types!,baseStatsNV50:{...FLAT_STATS,atk:10,def:170,mdef:210},equippedTechniques:['mazazo_primordial']});
 const st=round(data,start(data,setup(S('a'),[c]),setup(S('b'),[wall('w')])),{S0P0:self('mazazo_primordial'),S1P0:self('enfado')});
 assert.equal(eventsOf(st,'damage')[0]!.data!.attack,210);
});
test('Genethor recupera la mitad del daño real total contra dos enemigos',()=>{
 const c=creature('a',{speciesId:'genethor',types:data.species.get('genethor')!.types!,hpCurrent:100,baseStatsNV50:{...FLAT_STATS,hp:5000},equippedTechniques:['a_la_vida_lo_que_es_de_la_vida']});
 const st=round(data,start(data,setup(S('a'),[c]),setup(S('b'),[wall('w'),wall('v')],['w','v'])),{S0P0:self('a_la_vida_lo_que_es_de_la_vida'),S1P0:self('enfado'),S1P1:self('enfado')});
 const loss=eventsOf(st,'damage').filter(e=>e.actor===uid(0,'a')).reduce((n,e)=>n+Number(e.data!.loss),0);
 assert.equal(combatant(st,uid(0,'a')).hp,100+Math.round(loss/2));
});

test('Cadáver humano: estadísticas ordinarias e inferencia de trece cuerpos sin override',()=>{
 assert.deepEqual(ORDINARY_HUMAN_STATS,{hp:60,atk:20,matk:0,def:10,mdef:10,spe:25});
 const c=resolveCreature({...creature('h',{speciesId:'somicor',nv:25,types:['oscuridad','planta'],equippedTechniques:['horda']}),horde:[{speciesId:'humano',techniqueId:'punetazo',count:13}]},data);
 assert.equal(c.totalCorpseCount,13);assert.equal(c.horde![0]!.atkNV50,20);
 const a=setup(S('a'),[c]);assert.deepEqual(validatePreparation(a,data).filter(x=>x.severity==='error'),[]);
 const st=round(data,start(data,a,setup(S('b'),[wall('w')])),{S0P0:at('horda','S1P0'),S1P0:self('enfado')});
 assert.equal(eventsOf(st,'horde_corpse').length,13);
 assert.equal(eventsOf(st,'damage').filter(e=>e.actor===uid(0,'h')).length,13);
});
