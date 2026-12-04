import test from 'node:test';import assert from 'node:assert/strict';
import {ReviewSession} from '../../runtime-src/session-host.mjs';
import {createProfile as meihua} from '../../skills/cast-meihua/scripts/profile.mjs';
import {createProfile as ziwei} from '../../skills/analyze-ziwei/scripts/profile.mjs';
import {createProfile as bazi} from '../../skills/analyze-bazi/scripts/profile.mjs';
import {reviewInput} from '../fixtures/synthetic/native-inputs.mjs';import {ziweiReview} from '../fixtures/synthetic/ziwei-input.mjs';
import {answerFor} from '../fixtures/synthetic/answer.mjs';
import {buildWebFiles} from '../../tooling/build-web.mjs';

async function ready(method='meihua',domain='career'){
 const input=method==='ziwei'?ziweiReview():reviewInput(method);
 input.analysis_scope=method==='meihua'?'symbolic_event':'traditional_structure';
 if(method==='ziwei')input.method_inputs.interpretation={domain};
 if(method==='bazi')Object.assign(input.method_inputs.source,{birth_place:'PRIVATE LOCATION',birth_longitude:121,raw_civil_datetime:'2000-01-01T12:00:00+08:00'});
 const s=new ReviewSession(await ({meihua,ziwei,bazi}[method])());
 const subject_ref=s.store.registerSubject('PRIVATE SUBJECT'),event_ref=s.store.registerEvent(subject_ref,'PRIVATE EVENT',{reason:'Synthetic test'});
 const c=s.open({...input,subject_ref,event_ref,proposition_id:'synthetic'}),task_id=c.tasks[0].task_id;
 await s.handle({op:'compute',case_id:c.case_id,task_id});
 const d=s.factDraft(c.case_id,task_id),knowledge=await s.handle({op:'knowledge',case_id:c.case_id,task_id});
 const card=knowledge.cards[0];
 d.claims.push({claim_id:'main',nature:'traditional_interpretation',binding:d.binding,text:'Synthetic conditional claim used only to exercise the contract.',
   direction:'supportive',basis_refs:card.fact_requirements,knowledge_card_refs:[card.card_id+'@'+card.version]});d.answer=answerFor('main');
 return {s,c,task_id,d,knowledge,finalize:()=>s.handle({op:'finalize',case_id:c.case_id,task_id,draft:d})};
}
test('An interpretation without an answer fails without recomputing',async()=>{
 const x=await ready();delete x.d.answer;await assert.rejects(x.finalize(),e=>e.code==='ANSWER_REQUIRED');
 x.d.answer=answerFor('main');await x.finalize();assert.equal(x.s.store.records(x.c.case_id).length,1);
});
for(const [name,mutate,code] of [
 ['fact headline',d=>d.answer.primary_claim_id=d.claims[0].claim_id,'ANSWER_PRIMARY_CLAIM'],
 ['dangling action',d=>d.answer.next_step_claim_id='unobserved','ANSWER_NEXT_STEP'],
 ['missing change condition',d=>d.answer.change_conditions=[],'ANSWER_CHANGE_CONDITIONS'],
 ['probability hidden in counter evidence',d=>d.answer.counter_reading='A 90% probability','SEMANTIC_RISK_FLAG'],
 ['opposite score',d=>d.answer.tendency={score:-2,reason:'Synthetic reason',adjacent_reason:'Synthetic adjacent reason'},'TENDENCY_DIRECTION'],
 ['unknown as neutral',d=>{d.claims.at(-1).direction='unknown';d.answer.tendency={score:0,reason:'Missing data',adjacent_reason:'Cannot rank'};},'TENDENCY_DIRECTION']
])test('Reject '+name,async()=>{const x=await ready();mutate(x.d);await assert.rejects(x.finalize(),e=>e.code===code);});
test('A bounded score and an explicit abstention survive finalization',async()=>{
 const x=await ready();x.d.answer.tendency={score:1,reason:'Synthetic supporting evidence',adjacent_reason:'Synthetic counter evidence prevents +2'};
 assert.equal((await x.finalize()).answer.tendency.score,1);
 const y=await ready();y.d.claims.at(-1).direction='unknown';y.d.answer.tendency={score:null,reason:'Candidate disagreement',adjacent_reason:'Not enough to select a direction'};
 assert.equal((await y.finalize()).answer.tendency.score,null);
});
test('Ziwei career cards retain related palaces and exclude unrelated fields',async()=>{
 const x=await ready('ziwei');assert.equal(x.knowledge.domain,'career');
 assert.deepEqual(x.knowledge.cards.filter(c=>c.selector.kind==='domain').map(c=>c.selector.domain),['career']);
 // Fixture career is at 8: relations are 0,2,4; migration is 10 and body is 4.
 const palaces=x.knowledge.cards.filter(c=>c.selector.kind==='star').map(c=>Number(/\.p(\d+)$/.exec(c.card_id)[1]));
 assert.ok(palaces.length>0);assert.ok(palaces.every(p=>[0,2,4,8,10].includes(p)));
 await assert.rejects(x.s.handle({op:'knowledge',case_id:x.c.case_id,task_id:x.task_id,selection:{domain:'relationships'}}),e=>e.code==='KNOWLEDGE_DOMAIN_FROZEN');
 const imported=(await ready('ziwei','relationships')).knowledge.cards.find(c=>c.selector.kind==='domain');
 x.d.claims.at(-1).knowledge_card_refs=[imported.card_id+'@'+imported.version];
 await assert.rejects(x.finalize(),e=>e.code==='KNOWLEDGE_CARD_UNREVIEWED');
});
for(const method of ['bazi','ziwei','meihua'])test(method+' reading packet excludes raw personal records and reuses the run',async()=>{
 const x=await ready(method);const p=await x.s.handle({op:'reading_packet',case_id:x.c.case_id,task_id:x.task_id});
 const text=JSON.stringify(p);assert.ok(!text.includes('PRIVATE SUBJECT')&&!text.includes('PRIVATE EVENT')&&!text.includes('PRIVATE LOCATION'));
 for(const key of ['birth_place','longitude','civil_record','raw_civil_datetime','algorithm_gender','synthetic-birth'])assert.ok(!text.includes(key),key);
 assert.equal(p.source.verification,'not_verified_by_receiving_chat');assert.ok(p.facts);
 if(method!=='meihua')assert.equal(p.source.time_basis,'true_solar');
 assert.equal(x.s.store.records(x.c.case_id).length,1);
});
test('Web guides are self-contained text with source attribution and no local file links',async()=>{
 const files=await buildWebFiles();assert.equal(Object.keys(files).length,6);
 for(const [name,text] of Object.entries(files).filter(([n])=>n.endsWith('.md')&&n!=='INSTRUCTIONS.md')){
   assert.ok(text.includes('<!-- source: docs/answer-guide.md -->'),name);
   for(const [,target] of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g))assert.match(target,/^(https?:|mailto:|#)/);
 }
});
