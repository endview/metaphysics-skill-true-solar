import test from 'node:test';import assert from 'node:assert/strict';
import {createProfile as bazi} from '../../skills/analyze-bazi/scripts/profile.mjs';
import {createProfile as ziwei} from '../../skills/analyze-ziwei/scripts/profile.mjs';
import {ReviewSession} from '../../runtime-src/session-host.mjs';
import {pointer,digest} from '../../runtime-src/common.mjs';
import {fullInput,readingDraft,readingScenarios} from '../fixtures/synthetic/reading-v1.4.mjs';
import {reviewInput} from '../fixtures/synthetic/native-inputs.mjs';
import {buildWebFiles} from '../../tooling/build-web.mjs';

async function ready(method,input=fullInput(method)) {
  const s=new ReviewSession(await ({bazi,ziwei}[method])());
  const subject_ref=s.store.registerSubject('Synthetic only'),event_ref=s.store.registerEvent(subject_ref,'Synthetic',{reason:'Independent fixture'});
  const c=s.open({...input,subject_ref,event_ref,proposition_id:'synthetic-reading'}),q={case_id:c.case_id,task_id:c.tasks[0].task_id};
  const result=await s.handle({op:'compute',...q}),k=await s.handle({op:'knowledge',...q});
  return {s,c,q,k,result,d:s.factDraft(q.case_id,q.task_id),finish(d){return s.handle({op:'finalize',...q,draft:d});}};
}
const rules=x=>x.k.cards.filter(c=>c.binding?.role==='reading');

for(const method of ['bazi','ziwei'])test(method+' authored whole-chart claims bind actual facts and revise without recasting',async()=>{
  const x=await ready(method),d=readingDraft(x.d,x.k,method),bundle=await x.finish(d);
  assert.equal(bundle.validation.semantic_review,'not_performed');
  assert.ok(d.claims.filter(c=>c.nature==='traditional_interpretation').length>=2);
  assert.equal(digest(bundle.child_result.method_payload),x.result.output_digest);
  d.claims.at(-1).text+=' 此处只保留该层条件。';await x.finish(d);
  assert.equal(x.s.store.records(x.c.case_id).length,1);
  assert.equal(x.s.store.interpretationHistory(x.c.case_id,x.q.task_id).length,2);
});
test('The full synthetic example uses coherent supplied pillars, not the consultation chart',async()=>{
  const x=await ready('ziwei'),raw=x.result.native_payload.candidates.groups[0].facts.origin.natal.raw_chinese_date;
  assert.deepEqual(Object.values(raw).map(p=>p.heavenly_stem+p.earthly_branch),fullInput('bazi').method_inputs.pillars);
  const alt=await ready('ziwei',fullInput('ziwei',{alternative:true}));
  assert.deepEqual(Object.values(alt.result.native_payload.candidates.groups[0].facts.origin.natal.raw_chinese_date).map(p=>p.heavenly_stem+p.earthly_branch),fullInput('bazi',{alternative:true}).method_inputs.pillars);
});
test('Food/wealth eligibility changes when decisive natal evidence is removed',async()=>{
  const input=reviewInput('bazi',{analysis_scope:'traditional_structure'}),a=await ready('bazi',input);
  assert.ok(rules(a).some(c=>c.binding.reading_rule==='food-wealth'));
  input.method_inputs.pillars[3]='戊午';const b=await ready('bazi',input);
  assert.ok(!rules(b).some(c=>c.binding.reading_rule==='food-wealth'));
  assert.ok(!rules(b).some(c=>c.binding.reading_rule==='combine-transform'));
  const full=await ready('bazi');assert.ok(!rules(full).some(c=>c.binding.reading_rule==='food-wealth'));
});
test('Seasonal gate does not give every chart the same climate procedure',async()=>{
  const cold=await ready('bazi'),spring=await ready('bazi',reviewInput('bazi',{analysis_scope:'traditional_structure'}));
  assert.ok(rules(cold).some(c=>c.binding.reading_rule==='climate-strength'));
  assert.ok(!rules(spring).some(c=>c.binding.reading_rule==='climate-strength'));
});
test('A supplied later combination is not attributed to natal facts',async()=>{
  const input=reviewInput('bazi',{analysis_scope:'annual_cycle',window:fullInput('bazi').window});
  input.method_inputs.pillars=['甲子','丙寅','戊辰','戊午'];input.method_inputs.dayun='辛酉';input.method_inputs.liunian='庚申';
  const x=await ready('bazi',input),rs=rules(x).filter(c=>c.binding.reading_rule==='combine-transform');
  assert.ok(!rs.some(c=>c.binding.layer==='origin'));assert.ok(rs.some(c=>c.binding.layer==='decadal'));
  for(const card of rules(x).filter(c=>c.binding.layer==='origin'))assert.ok(card.fact_requirements.every(ref=>!ref.includes('/pillars/4')&&!ref.includes('/pillars/5')));
});
test('Ziwei topics select different evidence, retaining actual palace identity and empty palaces',async()=>{
  const x=await ready('ziwei'),rs=rules(x),roles=rs.find(c=>c.binding.reading_rule==='roles'&&c.binding.layer==='origin');
  const resources=rs.find(c=>c.binding.reading_rule==='resources'&&c.binding.layer==='origin');
  const relationships=rs.find(c=>c.binding.reading_rule==='relationships'&&c.binding.layer==='origin');
  assert.notDeepEqual(roles.fact_requirements,resources.fact_requirements);assert.notDeepEqual(resources.fact_requirements,relationships.fact_requirements);
  assert.ok(resources.fact_requirements.some(ref=>ref.endsWith('/palaces/7/stars/major')&&pointer(x.result.native_payload,ref).length===0));
  assert.ok(relationships.fact_requirements.some(ref=>ref.endsWith('/palaces/2/id')&&pointer(x.result.native_payload,ref)==='spouse'));
  const alternative=await ready('ziwei',fullInput('ziwei',{alternative:true}));
  const career=alternative.result.native_payload.candidates.groups[0].facts.origin.palaces.find(p=>p.id==='career');
  assert.equal(career.stars.major.length,0);
  assert.notEqual(digest(rules(alternative).find(c=>c.binding.reading_rule==='roles').prerequisites),digest(roles.prerequisites));
});
test('Same star at three time layers stays separately attributable',async()=>{
  const x=await ready('ziwei'),card=rules(x).find(c=>c.binding.reading_rule==='time-layers'&&c.binding.layer==='yearly');
  const values=card.fact_requirements.map(ref=>({ref,value:pointer(x.result.native_payload,ref)}));
  assert.ok(values.some(x=>x.ref.includes('/origin/')&&Array.isArray(x.value)&&x.value.some(s=>s.name==='武曲'&&s.transformation?.code==='lu')));
  assert.ok(values.some(x=>x.ref.includes('/decadal/transformations/')&&x.value.star.name==='武曲'&&x.value.type.code==='ji'));
  assert.ok(values.some(x=>x.ref.includes('/yearly/transformations/')&&x.value.star.name==='武曲'&&x.value.type.code==='ke'));
  assert.ok(values.some(x=>x.ref.endsWith('/yearly/applicability')&&x.value.full_gregorian_year===false));
});
for(const method of ['bazi','ziwei']){
  test(method+' stage evidence ablation removes stage procedures',async()=>{
    const x=await ready(method,fullInput(method,{scope:'traditional_structure'}));
    assert.ok(rules(x).length>0);assert.ok(rules(x).every(c=>c.binding.layer==='origin'));
    assert.ok(rules(x).every(c=>c.fact_requirements.every(ref=>!ref.includes('/yearly/')&&!ref.includes('/decadal/'))));
    const d=readingDraft(x.d,x.k,method);
    assert.ok(d.claims.every(c=>!['b-stage','z-stage','z-main'].includes(c.claim_id)));
    assert.equal(d.answer.primary_claim_id,method==='bazi'?'b-structure':'z-career');await x.finish(d);
  });
  test(method+' new primary cannot omit a candidate or substitute natal for the asked stage',async()=>{
    const input=fullInput(method);
    if(method==='bazi')input.method_inputs={candidate_set:[input.method_inputs,{...structuredClone(input.method_inputs),pillars:['己卯','丙子','戊午','甲寅'],review_chart_id:'other',candidate_id:'other'}]};
    else input.method_inputs.native_input.birth.true_solar={status:'candidate_set',verification_status:'user_declared',resolved_candidates:[{selector_id:'a',date:'2000-01-01',time_index:6},{selector_id:'b',date:'2000-01-01',time_index:2}]};
    const x=await ready(method,input),d=structuredClone(x.d);
    const selected=rules(x).filter(c=>c.binding.layer==='yearly'&&c.binding.reading_rule===(method==='bazi'?'climate-strength':'roles'));
    const main={claim_id:'main',binding:d.binding,nature:'traditional_interpretation',direction:'mixed',text:'Synthetic candidate binding exercise only.',
      counter_reading:'Synthetic competing reading.',conditions:['Synthetic condition.'],
      knowledge_card_refs:selected.map(c=>c.card_id+'@'+c.version),basis_refs:[...new Set(selected.flatMap(c=>c.fact_requirements))]};
    d.claims.push(main);d.answer={primary_claim_id:'main',counter_reading:'Synthetic counter.',change_conditions:['Synthetic change.'],next_step_claim_id:null};
    const original=structuredClone(main);main.knowledge_card_refs=main.knowledge_card_refs.slice(0,1);
    main.basis_refs=x.k.cards.find(c=>c.card_id+'@'+c.version===main.knowledge_card_refs[0]).fact_requirements;
    await assert.rejects(x.finish(d),e=>e.code==='READING_PRIMARY_COVERAGE');
    Object.assign(main,original);const natal=rules(x).filter(c=>c.binding.layer==='origin'&&c.binding.reading_rule===(method==='bazi'?'climate-strength':'roles'));
    main.knowledge_card_refs=natal.map(c=>c.card_id+'@'+c.version);main.basis_refs=[...new Set(natal.flatMap(c=>c.fact_requirements))];
    await assert.rejects(x.finish(d),e=>e.code==='READING_PRIMARY_COVERAGE');
  });
}
for(const [name,mutate,code] of [
  ['whole-chart shortcut',(d)=>d.claims.at(-1).basis_refs.push('/candidates/groups/0/facts/origin'),'READING_PRECISE_BASIS_REQUIRED'],
  ['missing counter',(d)=>delete d.claims.at(-1).counter_reading,'READING_COUNTER_REQUIRED'],
  ['missing conditions',(d)=>d.claims.at(-1).conditions=[],'READING_CONDITIONS_REQUIRED'],
  ['missing decisive reference',(d)=>d.claims.at(-1).basis_refs.pop(),'KNOWLEDGE_BASIS_MISMATCH']
])test('Topic draft rejects '+name,async()=>{
  const x=await ready('ziwei'),d=readingDraft(x.d,x.k,'ziwei');mutate(d);await assert.rejects(x.finish(d),e=>e.code===code);
});
test('A card cannot be transplanted from another chart, or poisoned by returned context',async()=>{
  const x=await ready('ziwei'),other=await ready('ziwei',fullInput('ziwei',{alternative:true}));
  const d=readingDraft(x.d,x.k,'ziwei');d.claims.at(-1).knowledge_card_refs=[rules(other).find(c=>c.binding.reading_rule==='time-layers'&&c.binding.layer==='yearly').card_id+'@1.0.0'];
  // The identifier contains the actual chart hash, so foreign bindings cannot substitute.
  d.claims.at(-1).basis_refs=rules(other).find(c=>c.binding.reading_rule==='time-layers'&&c.binding.layer==='yearly').fact_requirements;
  await assert.rejects(x.finish(d),e=>e.code==='KNOWLEDGE_CARD_UNREVIEWED');
  rules(x)[0].sources[0].reference='forged';rules(x)[0].fact_requirements=[];
  const fresh=await x.s.handle({op:'knowledge',...x.q});assert.ok(fresh.cards.find(c=>c.binding?.role==='reading').fact_requirements.length>0);
  assert.notEqual(fresh.cards.find(c=>c.binding?.role==='reading').sources[0].reference,'forged');
});
test('Portable sources include both rule registries and the topic synthesis guide',async()=>{
  const files=await buildWebFiles(),manifest=JSON.parse(files['manifest.json']);
  for(const file of ['skills/analyze-bazi/knowledge/reading-rules.json','skills/analyze-ziwei/knowledge/reading-rules.json','skills/metaphysics/references/topic-synthesis.md'])assert.ok(manifest.sources[file]);
});
test('Twelve model acceptance requests cover full/topic/decision/boundary and ablations',()=>{
  assert.equal(new Set(readingScenarios.map(s=>s.id)).size,12);
  const counts=Object.fromEntries(['full','topic','decision','boundary'].map(mode=>[mode,readingScenarios.filter(s=>s.mode===mode).length]));
  assert.deepEqual(counts,{full:4,topic:2,decision:2,boundary:4});
  assert.ok(readingScenarios.filter(s=>s.ablation).length>=2);
});
