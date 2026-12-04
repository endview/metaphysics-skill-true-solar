import {ziweiReview} from './ziwei-input.mjs';

export function careerInput(sample){
 const input=ziweiReview();input.question=sample.question;input.analysis_scope=sample.scope??'traditional_structure';
 input.criteria='只给本问题的条件式比较，保留具体反证、候选差异与现实边界';
 input.method_inputs.interpretation={domain:'career',focus:sample.focus};
 if(sample.time_index!==undefined)input.method_inputs.native_input.birth.true_solar.resolved_candidates=[{selector_id:'alternative',date:'2000-01-01',time_index:sample.time_index}];
 if(sample.multiple)input.method_inputs.native_input.birth.true_solar={status:'candidate_set',verification_status:'user_declared',resolved_candidates:[
  {selector_id:'first',date:'2000-01-01',time_index:6},{selector_id:'same-facts',date:'2000-01-01',time_index:6},{selector_id:'other-facts',date:'2000-01-01',time_index:7}]};
 if(sample.scope)input.window={kind:'cycle',raw_input:'Synthetic stage',source_ref:'synthetic:stage',cycle_id:'synthetic-stage',calendar_basis:'declared_true_solar',boundary_profile:'provided_only',precision:'decade'};
 if(sample.scope==='annual_cycle')Object.assign(input.window,{cycle_id:'synthetic-2024-lunar',boundary_profile:'lunar-new-year',precision:'year'});
 return input;
}

export function careerDraft(facts,knowledge,sample){
 const d=structuredClone(facts),rules=knowledge.cards.filter(card=>card.binding?.role==='question'&&card.binding.layer===knowledge.evidence.active_layer);
 const ref=card=>card.card_id+'@'+card.version,dirs=sample.multiple?['supportive','cautionary']:rules.map(()=>sample.direction);
 d.claims.push({claim_id:'main',nature:'traditional_interpretation',binding:d.binding,text:sample.text,direction:sample.direction,
  basis_refs:[...new Set(rules.flatMap(card=>card.fact_requirements))],knowledge_card_refs:rules.map(ref),
  counter_reading:sample.counter,conditions:sample.conditions,
  ziwei_evidence:{candidates:rules.map((card,i)=>({group_id:card.binding.group_id,layer:card.binding.layer,direction:dirs[i],card_refs:[ref(card)]}))}});
 d.answer={primary_claim_id:'main',counter_reading:sample.counter,change_conditions:sample.conditions,next_step_claim_id:null};
 return d;
}
