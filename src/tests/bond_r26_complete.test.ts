import { test } from 'node:test';
import assert from 'node:assert/strict';
import { creature, eventsOf, loadData, round, setup, start, summoner, FLAT_STATS } from './helpers.js';
import { createBattle } from '../engine/pipeline/battle.js';
import { legalActions } from '../engine/legality/actions.js';
import { ARENA_FLAGS } from '../engine/rules/arena.js';
import type { Action } from '../engine/model/battle.js';
const data=loadData();
const stats={...FLAT_STATS,hp:5000};
const ids=[...data.techniques.values()].filter(t=>t.overrideSource?.includes('bond_r26_complete')).map(t=>t.id);
const facts=Object.fromEntries(ARENA_FLAGS.map(f=>[f,true]));
function make(id:string, seed=1, withArena=true){
 const cap=data.capabilities.get(id)!;
 assert.equal(cap.kind,'technique');
 const form=cap.requiresForm ? [...data.capabilities.values()].find(c=>c.kind==='form'&&c.sourceSpecies===cap.sourceSpecies&&c.repertoire.includes(id)) : undefined;
 assert.ok(!cap.requiresForm||form,id);
 const a=setup(summoner('a','arconte',{amplitude:400,baseStats:stats,equippedTechniques:[form?.id??id],activeForm:form?.id}),[creature('f',{speciesId:cap.sourceSpecies!,nv:100,equippedTechniques:[]})]);
 const b=setup(summoner('b','arconte',{amplitude:400,baseStats:stats,equippedTechniques:[],externalWeapon:{id:'espada',ferromagnetic:true}}),[creature('r',{baseStatsNV50:stats,equippedTechniques:['enfado']})]);
 return createBattle(data,[a,b],{mode:'death',seed,config:withArena?{arena:{global:facts,positions:{S0H:{freePoint:'p0'},S1H:{freePoint:'p1'}}}}:{}});
}
const common={S0P0:{kind:'dodge'} as Action,S1P0:{kind:'technique',techniqueId:'enfado',target:{kind:'auto'}} as Action,S1H:{kind:'wait'} as Action};
for(const id of ids){
 test('Capacidad strict: '+id,()=>{
  const st=make(id); const opt=legalActions({st,data,controllers:{}},'S0H').find(o=>o.action.kind==='technique'&&o.action.techniqueId===id);
  assert.ok(opt?.legal,opt?.reason??id);
  const target=opt.targeting==='all'||opt.targetSide==='self'||opt.targetSide==='side'?{kind:'auto' as const}:{kind:'position' as const,positionId:opt.targetSide==='ally'?'S0H':'S1H'};
  const r=round(data,st,{...common,S0H:{kind:'technique',techniqueId:id,target}});
  assert.ok(r.log.some(e=>e.type==='technique'&&e.data?.technique===id),id);
 });
}
test('Los 23 overrides nuevos están presentes',()=>assert.equal(ids.length,23));
test('Pulso magnético retira arma externa ferromagnética',()=>{
 const id='vinculo_fulgurom_pulso_magnetico';const r=round(data,make(id),{...common,S0H:{kind:'technique',techniqueId:id,target:{kind:'position',positionId:'S1H'}}});
 assert.equal(eventsOf(r,'weapon_disarmed').length,1);assert.equal(r.sides[1].combatants.find(c=>c.personal)?.externalWeapon,undefined);
});
test('Marea no se declara sin agua acreditada',()=>{
 const id='vinculo_maraviel_marea_creciente';const st=make(id,1,false);const opt=legalActions({data,st,controllers:{}},'S0H').find(o=>o.action.kind==='technique'&&o.action.techniqueId===id);assert.equal(opt?.legal,false);
});
test('Invocar lluvia persiste hasta disiparla',()=>{
 const id='vinculo_pelagon_invocar_lluvia';let st=round(data,make(id),{...common,S0H:{kind:'technique',techniqueId:id,target:{kind:'auto'}}});assert.equal(st.environment?.id,'llovizna');
 st=round(data,st,{...common,S0H:{kind:'dissipate_rain'}});assert.equal(st.environment,null);
});
test('Piroclastos dura tres rondas y excluye a Typherion',()=>{
 const t=creature('t',{speciesId:'typherion',types:data.species.get('typherion')!.types!,baseStatsNV50:stats,equippedTechniques:['lluvia_de_piroclastos']});
 const w=creature('r',{baseStatsNV50:stats,equippedTechniques:['enfado']});
 let st=start(data,setup(summoner('a','invocador',{amplitude:null}),[t]),setup(summoner('b','invocador',{amplitude:null}),[w]));
 for(let i=0;i<3;i++)st=round(data,st,{S0P0:i===0?{kind:'technique',techniqueId:'lluvia_de_piroclastos',target:{kind:'auto'}}:{kind:'dodge'},S1P0:{kind:'technique',techniqueId:'enfado',target:{kind:'auto'}}});
 assert.equal(st.sides[1].combatants[0]!.hp,2750);assert.equal(st.sides[0].combatants[0]!.hp,5000);assert.equal(st.pyroclasts,undefined);
});
