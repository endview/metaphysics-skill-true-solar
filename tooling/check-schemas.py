#!/usr/bin/env python3
"""Validate real local execution outputs against bundled JSON Schemas."""
from pathlib import Path
import json,subprocess
from jsonschema import Draft202012Validator
root=Path(__file__).resolve().parents[1]
script="""
import {ReviewSession} from './runtime-src/session-host.mjs';
import {reviewInput} from './tests/fixtures/synthetic/native-inputs.mjs';import {ziweiReview} from './tests/fixtures/synthetic/ziwei-input.mjs';
import {RouterV5} from './runtime-src/route-v5.mjs';import {LocalRouteHost} from './runtime-src/local-route-host.mjs';
import {careerReadings} from './tests/fixtures/synthetic/ziwei-career-readings.mjs';
import {careerInput,careerDraft} from './tests/fixtures/synthetic/ziwei-career-session.mjs';
const samples=[];
for(const [method,name] of [['bazi','analyze-bazi'],['ziwei','analyze-ziwei'],['meihua','cast-meihua']]){
 const {createProfile}=await import('./skills/'+name+'/scripts/profile.mjs');const session=new ReviewSession(await createProfile());
 const result=await session.review(method==='ziwei'?ziweiReview():reviewInput(method));
 samples.push(['metaphysics.case.v1',result.case_snapshot],['metaphysics.execution-record.v1',result.execution_record],['metaphysics.execution-bundle.v1',result.bundle],['metaphysics.standard-child.v1',result.bundle.child_result]);
 const interpreted=method==='ziwei'?ziweiReview():reviewInput(method);interpreted.analysis_scope=method==='meihua'?'symbolic_event':'traditional_structure';
 if(method==='ziwei')interpreted.method_inputs.interpretation={domain:'career'};
 const subject_ref=session.store.registerSubject('Synthetic interpretation'),event_ref=session.store.registerEvent(subject_ref,'Synthetic',{reason:'Independent schema fixture'});
 const c=session.open({...interpreted,subject_ref,event_ref,proposition_id:'schema-interpretation'}),task_id=c.tasks[0].task_id;
 await session.handle({op:'compute',case_id:c.case_id,task_id});
 const d=session.factDraft(c.case_id,task_id),knowledge=await session.handle({op:'knowledge',case_id:c.case_id,task_id}),card=knowledge.cards[0];
 d.claims.push({claim_id:'schema-reading',nature:'traditional_interpretation',binding:d.binding,text:'Synthetic schema example only.',direction:'mixed',basis_refs:card.fact_requirements,knowledge_card_refs:[card.card_id+'@'+card.version]});
 d.answer={primary_claim_id:'schema-reading',counter_reading:'Synthetic contrary evidence.',change_conditions:['Another candidate changes this fixture.'],next_step_claim_id:null,tendency:{score:0,reason:'Synthetic balanced fixture',adjacent_reason:'No direction in this fixture'}};
 const interpretedBundle=await session.handle({op:'finalize',case_id:c.case_id,task_id,draft:d});
 samples.push(['metaphysics.interpretation-draft.v1',d],['metaphysics.execution-bundle.v1',interpretedBundle]);
}
const host=new LocalRouteHost({bazi:process.cwd()+'/skills/analyze-bazi'}),router=new RouterV5(host),r={request_id:'schema-test',subject_ref:'s',event_ref:'e',proposition_id:'p',question:'Synthetic review',criteria:'Structural only',methods:['bazi'],inputs:{bazi:reviewInput('bazi')}};
const plan=router.plan(r),out=await router.run(r);samples.push(['metaphysics.route-plan.v4',plan],['metaphysics.adapter-task.v4',plan.tasks[0]],['metaphysics.route-output.v5',out],['metaphysics.adapter-result.v4',out.results[0]]);
const input=reviewInput('bazi');input.analysis_scope='traditional_structure';
const routed=new RouterV5(host),req={...r,request_id:'schema-interpreted-route',event_ref:'interpreted-event',inputs:{bazi:input}};
const first=await routed.run(req),{context}=routed.branchContext(first.route_id,'bazi'),draft=context.facts,card=context.knowledge.cards[0];
draft.claims.push({claim_id:'routed-reading',nature:'traditional_interpretation',binding:draft.binding,text:'Synthetic routed schema example.',direction:'unknown',basis_refs:card.fact_requirements,knowledge_card_refs:[card.card_id+'@'+card.version]});
draft.answer={primary_claim_id:'routed-reading',counter_reading:'Synthetic alternative.',change_conditions:['More fixture evidence is needed.'],next_step_claim_id:null};
const final=await routed.finalizeBranch(first.route_id,'bazi',draft);samples.push(['metaphysics.route-output.v5',final],['metaphysics.adapter-result.v4',final.results[0]]);
const ziweiHost=new LocalRouteHost({ziwei:process.cwd()+'/skills/analyze-ziwei'}),focused=new RouterV5(ziweiHost),focusedRequest={...r,request_id:'schema-focused-route',event_ref:'focused-event',question:careerReadings[0].question,methods:['ziwei'],inputs:{ziwei:careerInput(careerReadings[0])}};
const focusedRun=await focused.run(focusedRequest),focusedContext=focused.branchContext(focusedRun.route_id,'ziwei').context;
const focusedDraft=careerDraft(focusedContext.facts,focusedContext.knowledge,careerReadings[0]);
const focusedFinal=await focused.finalizeBranch(focusedRun.route_id,'ziwei',focusedDraft);
samples.push(['metaphysics.interpretation-draft.v1',focusedDraft],['metaphysics.route-output.v5',focusedFinal],['metaphysics.adapter-result.v4',focusedFinal.results[0]]);
const {createProfile:focusedProfile}=await import('./skills/analyze-ziwei/scripts/profile.mjs'),focusedSession=new ReviewSession(await focusedProfile());
const fsu=focusedSession.store.registerSubject('Synthetic'),fe=focusedSession.store.registerEvent(fsu,'Synthetic',{reason:'Focused schema fixture'});
const fc=focusedSession.open({...careerInput(careerReadings[0]),subject_ref:fsu,event_ref:fe,proposition_id:'focused'}),fq={case_id:fc.case_id,task_id:fc.tasks[0].task_id};
await focusedSession.handle({op:'compute',...fq});
const fk=await focusedSession.handle({op:'knowledge',...fq}),fd=careerDraft(focusedSession.factDraft(fq.case_id,fq.task_id),fk,careerReadings[0]);
samples.push(['metaphysics.execution-bundle.v1',await focusedSession.handle({op:'finalize',...fq,draft:fd})]);
console.log(JSON.stringify(samples));
"""
samples=json.loads(subprocess.check_output(['node','--input-type=module','-e',script],cwd=root,text=True))
schemas={p.stem:json.loads(p.read_text()) for p in (root/'runtime-src/schema').glob('*.json')}
for s in schemas.values():Draft202012Validator.check_schema(s)
errors=[]
for name,value in samples:
 for e in Draft202012Validator(schemas[name]).iter_errors(value):errors.append({'schema':name,'path':'/'.join(map(str,e.path)),'message':e.message})
manifest=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {sourceManifest} from './tooling/source-manifest.mjs';console.log(JSON.stringify(await sourceManifest(process.cwd())));"],cwd=root,text=True))
report={'source_digest':manifest['digest'],'sample_count':len(samples),'schema_count':len(schemas),'errors':errors,'status':'passed' if not errors else 'failed'}
(root/'reports/schema-check.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2));raise SystemExit(bool(errors))
