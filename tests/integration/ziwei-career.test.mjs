import test from 'node:test';import assert from 'node:assert/strict';import {fileURLToPath} from 'node:url';
import {ReviewSession} from '../../runtime-src/session-host.mjs';
import {createProfile,prepareZiwei} from '../../skills/analyze-ziwei/scripts/profile.mjs';
import {validateCareerDraft} from '../../skills/analyze-ziwei/scripts/career-reading.mjs';
import {selectKnowledge} from '../../runtime-src/knowledge.mjs';
import {RouterV5} from '../../runtime-src/route-v5.mjs';import {LocalRouteHost} from '../../runtime-src/local-route-host.mjs';
import {careerReadings} from '../fixtures/synthetic/ziwei-career-readings.mjs';
import {careerInput as inputFor,careerDraft as draftFor} from '../fixtures/synthetic/ziwei-career-session.mjs';
import {buildWebFiles} from '../../tooling/build-web.mjs';import {digest} from '../../runtime-src/common.mjs';

async function ready(sample){
 const input=inputFor(sample),s=new ReviewSession(await createProfile());
 const subject_ref=s.store.registerSubject('Synthetic'),event_ref=s.store.registerEvent(subject_ref,'Synthetic',{reason:'Independent fixture'});
 const c=s.open({...input,subject_ref,event_ref,proposition_id:sample.id}),q={case_id:c.case_id,task_id:c.tasks[0].task_id};
 const result=await s.handle({op:'compute',...q}),k=await s.handle({op:'knowledge',...q}),d=draftFor(s.factDraft(q.case_id,q.task_id),k,sample);
 return {s,input,c,q,result,k,d,finish:()=>s.handle({op:'finalize',...q,draft:d})};
}
for(const sample of careerReadings.filter(s=>!s.partial))test(sample.id+': authored career example binds real synthetic chart facts',async()=>{
 const x=await ready(sample),bundle=await x.finish();
 assert.equal(bundle.answer.primary_claim_id,'main');assert.equal(x.s.store.records(x.c.case_id).length,1);
 const proof=bundle.claim_provenance.find(p=>p.claim_id==='main').ziwei_evidence;
 assert.deepEqual(proof,x.d.claims.at(-1).ziwei_evidence);
 assert.equal(digest(bundle.child_result.method_payload),x.result.output_digest);
 if(sample.time_index===7){
  const target=x.result.native_payload.candidates.groups[0].facts.origin.palaces.find(p=>p.id==='career');
  assert.deepEqual(target.stars.major.map(s=>s.name),['太阳','天梁']);
 }
 if(sample.time_index===2){
  const rows=x.k.evidence.groups[0].rows,empty=rows.find(r=>r.kind==='empty_palace'&&r.role==='primary');
  assert.deepEqual(empty.value,[]);assert.ok(rows.some(r=>r.kind==='star'&&r.value.name==='天同'));
 }
 if(sample.scope){
  const rows=x.k.evidence.groups[0].rows;
  assert.ok(rows.some(r=>r.layer==='origin'&&r.kind==='star'&&r.value.name==='武曲'&&r.value.transformation?.code==='lu'));
  assert.ok(rows.some(r=>r.layer==='decadal'&&r.kind==='transformation'&&r.value.star.name==='武曲'&&r.value.type.code==='ji'));
 }
 if(sample.multiple){assert.equal(proof.candidates.length,2);assert.equal(x.result.native_payload.candidates.requested_count,3);}
});
test('Same chart three questions yield distinct tasks and evidence roles',async()=>{
 const xs=[];for(const s of careerReadings.slice(0,3))xs.push(await ready(s));
 assert.equal(new Set(xs.map(x=>x.result.native_payload.candidates.groups[0].chart_hash)).size,1);
 assert.equal(new Set(xs.map(x=>x.k.evidence.task)).size,3);
 assert.notDeepEqual(xs[0].k.evidence.groups[0].primary_palaces,xs[2].k.evidence.groups[0].primary_palaces);
 for(const x of xs)assert.ok(x.k.evidence.groups[0].rows.some(row=>row.roles.includes('primary')));
});
for(const [name,mutate,code] of [
 ['missing proof',x=>delete x.d.claims.at(-1).ziwei_evidence,'ZIWEI_EVIDENCE_REQUIRED'],
 ['whole-chart citation',x=>x.d.claims.at(-1).basis_refs.push('/candidates/groups/0/facts/origin'),'ZIWEI_PRECISE_BASIS_REQUIRED'],
 ['wrong candidate',x=>x.d.claims.at(-1).ziwei_evidence.candidates[0].group_id='foreign','ZIWEI_CANDIDATE_BINDING'],
 ['wrong question rule',x=>x.d.claims.at(-1).ziwei_evidence.candidates[0].card_refs=['forged@1'],'ZIWEI_RULE_BINDING']
])test('Focused validation rejects '+name,async()=>{const x=await ready(careerReadings[0]);mutate(x);await assert.rejects(x.finish(),e=>e.code===code);});
test('Formal authority cannot become a positive verdict or neutral score',async()=>{
 const x=await ready(careerReadings[1]);x.d.claims.at(-1).direction='supportive';
 await assert.rejects(x.finish(),e=>e.code==='ZIWEI_ABSTENTION_REQUIRED');
 x.d.claims.at(-1).direction='unknown';x.d.answer.tendency={score:0,reason:'Synthetic',adjacent_reason:'Synthetic'};
 await assert.rejects(x.finish(),e=>e.code==='ZIWEI_UNSCORABLE');
});
test('Candidate disagreement and omissions cannot be hidden in a headline',async()=>{
 const x=await ready(careerReadings[6]);x.d.claims.at(-1).direction='supportive';
 await assert.rejects(x.finish(),e=>e.code==='ZIWEI_ABSTENTION_REQUIRED');
 x.d.claims.at(-1).direction='unknown';const claim=x.d.claims.at(-1),keep=claim.ziwei_evidence.candidates[0];
 claim.ziwei_evidence.candidates=[keep];claim.knowledge_card_refs=keep.card_refs;
 const card=x.k.cards.find(c=>c.card_id+'@'+c.version===keep.card_refs[0]);claim.basis_refs=card.fact_requirements;
 await assert.rejects(x.finish(),e=>e.code==='ZIWEI_CANDIDATE_COVERAGE');
});
test('Stage claims cannot cite only origin as if it were the requested decadal layer',async()=>{
 const x=await ready(careerReadings[5]);x.d.claims.at(-1).ziwei_evidence.candidates[0].layer='origin';
 await assert.rejects(x.finish(),e=>e.code==='ZIWEI_LAYER');
});
test('Annual evidence preserves origin, decadal and yearly transformations as separate records',async()=>{
 const x=await ready({...careerReadings[5],id:'annual-fixture',scope:'annual_cycle',
  text:'本命武曲化禄、大限武曲化忌、当前流年武曲化科，三层分别保留。所问流年的主判断使用当前周期映射与四化，不把本命当作本年结果。',
  counter:'流年化科不能直接证明升职或收入结果，阶段结构与现实条件需要分开。',
  conditions:['只限于目标日期所属农历流年周期，不外推完整公历年。']});
 assert.equal(x.k.evidence.active_layer,'yearly');
 const rows=x.k.evidence.groups[0].rows;
 assert.ok(rows.some(r=>r.layer==='origin'&&r.kind==='star'&&r.value.name==='武曲'&&r.value.transformation?.code==='lu'));
 assert.ok(rows.some(r=>r.layer==='decadal'&&r.kind==='transformation'&&r.value.star.name==='武曲'&&r.value.type.code==='ji'));
 assert.ok(rows.some(r=>r.layer==='yearly'&&r.kind==='transformation'&&r.value.star.name==='武曲'&&r.value.type.code==='ke'));
 await x.finish();
});
test('A stage answer may retain a separately bound origin background claim',async()=>{
 const x=await ready(careerReadings[5]),card=x.k.cards.find(c=>c.binding?.role==='question'&&c.binding.layer==='origin');
 const ref=card.card_id+'@'+card.version;
 const context={...structuredClone(x.d.claims.at(-1)),claim_id:'origin-background',text:'本命资源结构仅作固定背景，不冒充所给大限的结果。',
  basis_refs:card.fact_requirements,knowledge_card_refs:[ref],
  ziwei_evidence:{candidates:[{group_id:card.binding.group_id,layer:'origin',direction:'mixed',card_refs:[ref]}]}};
 x.d.claims.push(context);const b=await x.finish();assert.equal(b.claim_provenance.at(-1).ziwei_evidence.candidates[0].layer,'origin');
});
test('Dictionary labels alone cannot replace the question comparison procedure',async()=>{
 const x=await ready(careerReadings[0]),card=x.k.cards.find(c=>c.binding?.role==='dictionary'),ref=card.card_id+'@'+card.version,claim=x.d.claims.at(-1);
 claim.knowledge_card_refs=[ref];claim.basis_refs=card.fact_requirements;claim.ziwei_evidence.candidates[0].card_refs=[ref];
 await assert.rejects(x.finish(),e=>e.code==='ZIWEI_QUESTION_RULE_REQUIRED');
});
test('An origin background claim cannot smuggle in a later-layer dictionary fact',async()=>{
 const x=await ready(careerReadings[5]),base=x.k.cards.find(c=>c.binding?.role==='question'&&c.binding.layer==='origin');
 const later=x.k.cards.find(c=>c.binding?.role==='dictionary'&&c.binding.layer==='decadal'),refs=[base,later].map(c=>c.card_id+'@'+c.version);
 const context={...structuredClone(x.d.claims.at(-1)),claim_id:'bad-origin-background',knowledge_card_refs:refs,basis_refs:[...base.fact_requirements,...later.fact_requirements],
  ziwei_evidence:{candidates:[{group_id:base.binding.group_id,layer:'origin',direction:'mixed',card_refs:refs}]}};
 x.d.claims.push(context);await assert.rejects(x.finish(),e=>e.code==='ZIWEI_LAYER');
});
test('Mutating returned context cannot poison source rules or palace selection',async()=>{
 const x=await ready(careerReadings[0]),original=[...x.k.evidence.groups[0].primary_palaces];
 x.k.evidence.groups[0].primary_palaces.splice(0,original.length,'foreign');
 x.k.cards.find(c=>c.binding?.role==='question').sources[0].reference='forged:source';
 const fresh=await x.s.handle({op:'knowledge',...x.q});
 assert.deepEqual(fresh.evidence.groups[0].primary_palaces,original);
 assert.match(fresh.cards.find(c=>c.binding?.role==='question').sources[0].reference,/^https:\/\/github.com\/endview\//);
 await x.finish();
});
test('Focus is validated before freezing and cannot be changed after a run',async()=>{
 const input=inputFor(careerReadings[0]);input.method_inputs.interpretation.focus='stage_priority';
 assert.throws(()=>prepareZiwei(input.method_inputs,input),e=>e.code==='ZIWEI_STAGE_SCOPE_REQUIRED');
 input.method_inputs.interpretation={domain:'relationships',focus:'role_fit'};
 assert.throws(()=>prepareZiwei(input.method_inputs,input),e=>e.code==='ZIWEI_FOCUS');
 const x=await ready(careerReadings[0]),changed={...x.input,subject_ref:x.c.subject_ref,event_ref:x.c.event_ref,proposition_id:careerReadings[0].id};
 changed.method_inputs=structuredClone(changed.method_inputs);changed.method_inputs.interpretation.focus='delivery_balance';
 assert.throws(()=>x.s.open(changed),e=>e.code==='CASE_CHANGE_REQUIRES_REVIEW');
});
test('Domain-only v1.2 users keep the old path and cannot smuggle focused evidence',async()=>{
 const x=await ready(careerReadings[0]),legacy=structuredClone(x.c);delete legacy.tasks[0].method_inputs.interpretation.focus;
 const k=await selectKnowledge(await createProfile(),x.result.native_payload,legacy);
 assert.equal(k.evidence,undefined);assert.equal(k.card_count,11);
 assert.throws(()=>validateCareerDraft({draft:x.d,c:legacy,payload:x.result.native_payload,knowledge_cards:k.cards}),e=>e.code==='ZIWEI_FOCUS_REQUIRED');
});
test('Reading export retains focus without claiming receiving-chat verification',async()=>{
 const x=await ready(careerReadings[0]),packet=await x.s.handle({op:'reading_packet',...x.q});
 assert.equal(packet.focus,'role_fit');assert.equal(packet.source.verification,'not_verified_by_receiving_chat');
});
test('Portable web material includes the scoped guide and registered reading procedures',async()=>{
 const files=await buildWebFiles(),m=JSON.parse(files['manifest.json']);
 assert.ok(m.sources['skills/analyze-ziwei/references/career-reading.md']);
 assert.ok(m.sources['skills/analyze-ziwei/knowledge/career-rules.json']);
 // C8 is an authored partial-chart abstention, not simulated tool execution or a measured model answer.
});
test('Focused routing preserves evidence through finalization without a second cast',async()=>{
 const root=fileURLToPath(new URL('../../skills/analyze-ziwei/',import.meta.url)),router=new RouterV5(new LocalRouteHost({ziwei:root}));
 const sample=careerReadings[0],req={request_id:'focused-route',subject_ref:'s',event_ref:'e',proposition_id:'p',question:sample.question,criteria:'Conditional comparison',methods:['ziwei'],inputs:{ziwei:inputFor(sample)}};
 const first=await router.run(req),{context}=router.branchContext(first.route_id,'ziwei');
 const draft=draftFor(context.facts,context.knowledge,sample),result=await router.finalizeBranch(first.route_id,'ziwei',draft);
 assert.equal(result.overall_status,'ok');assert.ok(result.results[0].claim_provenance.find(p=>p.claim_id==='main').ziwei_evidence);
 assert.equal(router.branchContext(first.route_id,'ziwei').context.execution_record.run_id,context.execution_record.run_id);
});
