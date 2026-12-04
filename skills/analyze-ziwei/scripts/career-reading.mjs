// SPDX-License-Identifier: AGPL-3.0-only
// Select and bind existing chart facts. This module neither casts charts nor predicts outcomes.
import fs from 'node:fs/promises';
import {clone,need,plain,pointer,text,parseStrictJson} from './_runtime/common.mjs';

export const CAREER_FOCI=Object.freeze(['role_fit','formal_authority','delivery_balance','environment_choice','stage_priority']);
const directions=['supportive','cautionary','mixed','neutral','unknown'];
const roots={
  role_fit:['career','soul','wealth'],
  formal_authority:['career'],
  delivery_balance:['career','wealth','soul'],
  environment_choice:['career','surface','friends','soul'],
  stage_priority:['career','soul','wealth','surface']
};
const layerFor=scope=>({annual_cycle:'yearly',multi_year_stage:'decadal'}[scope]??'origin');
const inputFor=c=>c.tasks?.find(t=>t.method==='ziwei')?.method_inputs??c.method_inputs;
export function careerFocus(c){return inputFor(c)?.interpretation?.focus??null;}
export function validateFocus(input,c){
  const focus=input.interpretation?.focus;
  if(focus===undefined)return;
  need(input.interpretation.domain==='career'&&CAREER_FOCI.includes(focus),'ZIWEI_FOCUS');
  need(c.analysis_scope!=='structural_review','ZIWEI_FOCUS_REQUIRES_INTERPRETATION');
  if(focus==='stage_priority')need(['annual_cycle','multi_year_stage'].includes(c.analysis_scope),'ZIWEI_STAGE_SCOPE_REQUIRED');
}
const ruleSource={
  reference:'https://github.com/endview/metaphysics-skill-true-solar/blob/v1.3/skills/analyze-ziwei/references/career-reading.md',
  locator:'问题焦点、关系取证、异层四化与候选覆盖',
  license:'AGPL-3.0-only; project-authored reading protocol, not a classical combination verdict'
};

export async function selectCareerKnowledge(root,payload,c,{domain,max_cards}){
  const focus=careerFocus(c);
  if(!focus)return null; // Preserve domain-only v1.2 callers.
  need(domain==='career','ZIWEI_FOCUS');
  const rules=parseStrictJson(await fs.readFile(new URL('knowledge/career-rules.json',root),'utf8'));
  need(rules.schema==='ziwei.career-rules.v1','ZIWEI_RULE_SCHEMA');
  const rule=rules.rules.find(r=>r.focus===focus);need(rule,'ZIWEI_RULE_UNREGISTERED');
  const dictionary=parseStrictJson(await fs.readFile(new URL('knowledge/cards.json',root),'utf8')).cards;
  const active=layerFor(c.analysis_scope),layers=active==='yearly'?['origin','decadal','yearly']:active==='decadal'?['origin','decadal']:['origin'];
  const cards=[],groups=[];
  payload.candidates.groups.forEach((group,g)=>{
    const prefix='/candidates/groups/'+g,rows=[],seen=new Map(),palaces=group.facts.origin.palaces;
    function add(ref,layer,role,kind){
      const key=layer+':'+ref;
      if(seen.has(key)){const row=seen.get(key);if(!row.roles.includes(role))row.roles.push(role);return;}
      const row={pointer:ref,value:clone(pointer(payload,ref)),layer,role,roles:[role],kind};
      seen.set(key,row);rows.push(row);
    }
    function addPalace(index,layer,role){
      const p=palaces.find(p=>p.index===index);need(p,'ZIWEI_PALACE_MISSING');
      const pos=palaces.indexOf(p),base=prefix+'/facts/origin/palaces/'+pos;
      add(base+'/id','origin',role,'palace_identity');
      add(base+'/is_body_palace','origin',role,'body_marker');
      if(p.stars.major.length===0)add(base+'/stars/major','origin',role,'empty_palace');
      for(const type of ['major','minor'])p.stars[type].forEach((star,s)=>{
        const ref=base+'/stars/'+type+'/'+s;add(ref,'origin',role,'star');
        const entry=dictionary.find(card=>card.selector?.kind==='star'&&card.selector.name===star.name);
        if(entry&&!cards.some(card=>card.binding?.group_id===group.group_id&&card.fact_requirements[0]===ref)){
          cards.push({...clone(entry),card_id:entry.card_id+'.'+focus+'.g'+g+'.p'+index+'.'+type+s,
            fact_requirements:[ref],prerequisites:[{op:'equals',pointer:ref,value:clone(star)}],
            binding:{group_id:group.group_id,layer:'origin',focus,role:'dictionary'}});
        }
      });
      // A stage palace is a mapping onto a natal index, not a replacement natal palace.
      if(layer!=='origin'){
        const map=group.facts[layer].palace_names,at=map.findIndex(p=>p.index===index);need(at>=0,'ZIWEI_PALACE_MISSING');
        add(prefix+'/facts/'+layer+'/palace_names/'+at,layer,role,'stage_mapping');
      }
      return p;
    }
    for(const layer of layers){
      const facts=group.facts[layer],map=layer==='origin'?palaces:facts.palace_names;
      const target=map.find(p=>p.id==='career');need(target,'ZIWEI_PALACE_MISSING');
      const ri=facts.relations.findIndex(r=>r.target.index===target.index);need(ri>=0,'ZIWEI_RELATION_MISSING');
      const relation=facts.relations[ri];
      for(const key of ['target','opposite','wealth','career']){
        add(prefix+'/facts/'+layer+'/relations/'+ri+'/'+key,layer,key==='target'?'primary':'related','palace_relation');
        addPalace(relation[key].index,layer,key==='target'?'primary':'related');
      }
      for(const id of roots[focus]){
        const p=map.find(p=>p.id===id);need(p,'ZIWEI_PALACE_MISSING');addPalace(p.index,layer,id);
      }
      for(const p of palaces.filter(p=>p.is_body_palace))addPalace(p.index,layer,'body_background');
      if(layer!=='origin'){
        add(prefix+'/facts/'+layer+'/applicability',layer,'time_boundary','applicability');
        facts.transformations.forEach((change,i)=>{
          const ref=prefix+'/facts/'+layer+'/transformations/'+i;add(ref,layer,'layer_change','transformation');
          // Keep the location and natal transformation of this exact star for comparison.
          for(const p of palaces)for(const type of ['major','minor'])p.stars[type].forEach((star,s)=>{
            if(star.name===change.star.name)add(prefix+'/facts/origin/palaces/'+palaces.indexOf(p)+'/stars/'+type+'/'+s,'origin','layer_comparison','star');
          });
        });
      }
    }
    for(const row of rows){
      const label=row.kind==='star'?row.value.transformation?.label:row.kind==='transformation'?row.value.type?.label:null;
      const entry=dictionary.find(card=>card.selector?.kind==='transformation'&&card.selector.name===label);
      if(entry)cards.push({...clone(entry),card_id:entry.card_id+'.'+focus+'.g'+g+'.'+row.layer+'.e'+rows.indexOf(row),
        fact_requirements:[row.pointer],prerequisites:[{op:'equals',pointer:row.pointer,value:clone(row.value)}],
        binding:{group_id:group.group_id,layer:row.layer,focus,role:'dictionary'}});
    }
    const bindings=[{op:'equals',pointer:prefix+'/chart_hash',value:group.chart_hash}];
    for(const layer of layers){
      const through=layers.slice(0,layers.indexOf(layer)+1);
      const evidence=rows.filter(row=>through.includes(row.layer)).map(row=>row.pointer);
      cards.push({
      card_id:'ziwei.focus.'+focus+'.'+layer+'.g'+g,version:'1.0.0',method:'ziwei',
      tradition_profile:'ziwei-question-reading-v1',review_status:'reviewed',
      review_scope:'Project-authored comparison procedure; no empirical or expert certification.',
      sources:[clone(ruleSource)],meaning:rule.meaning+' 本卡的解释层为 '+layer+'，不得冒充其他时间层。',prerequisites:bindings,fact_requirements:[...new Set(evidence)],
      counter_readings:clone(rule.counter_readings),not_inferable:clone(rule.not_inferable),
      use_policy:rule.use_policy,scopes:[c.analysis_scope],
      binding:{group_id:group.group_id,layer,focus,role:'question'}
      });
    }
    groups.push({group_id:group.group_id,candidate_count:group.candidate_ids.length,active_layer:active,
      primary_palaces:[...roots[focus]],rows,
      constraints:['原宫星曜保持原位，借看的对宫不写成本宫有星。','生年、大限、流年分别解释；相同星曜的异层四化不合并计分。']});
  });
  return {cards,scope:c.analysis_scope,domain,focus,card_count:cards.length,read_count:2,
    suggested_context_limit:max_cards,requires_pagination:cards.length>max_cards,review_scope:'source_and_contract_only',
    evidence:{schema:'ziwei.question-evidence.v1',focus,active_layer:active,groups,
      task:rule.task,alternatives:clone(rule.alternatives),stop_conditions:clone(rule.stop_conditions),
      limitations:['This evidence set binds chart facts and reading rules. It does not determine real-world outcomes.']}};
}

export function validateCareerDraft({draft,c,payload,knowledge_cards}){
  const focus=careerFocus(c);
  if(!focus){need(!draft.claims.some(x=>x.ziwei_evidence!==undefined),'ZIWEI_FOCUS_REQUIRED');return;}
  need(draft.claims.every(x=>x.nature==='traditional_interpretation'||x.ziwei_evidence===undefined),'ZIWEI_EVIDENCE_NATURE');
  if(draft.status!=='ok')return;
  need(plain(draft.answer),'ANSWER_REQUIRED');
  const groups=payload.candidates.groups,active=layerFor(c.analysis_scope);
  const primary=draft.claims.find(x=>x.claim_id===draft.answer?.primary_claim_id);
  need(primary?.nature==='traditional_interpretation','ANSWER_PRIMARY_CLAIM');
  for(const claim of draft.claims.filter(x=>x.nature==='traditional_interpretation')){
    const proof=claim.ziwei_evidence;
    need(plain(proof)&&Object.keys(proof).length===1&&Array.isArray(proof.candidates)&&proof.candidates.length>0,'ZIWEI_EVIDENCE_REQUIRED');
    need(Array.isArray(claim.knowledge_card_refs)&&claim.knowledge_card_refs.length>0,'KNOWLEDGE_CARD_REQUIRED');
    const cited=new Set(claim.knowledge_card_refs),covered=new Set(),allowed=new Set();
    for(const entry of proof.candidates){
      need(plain(entry)&&Object.keys(entry).every(k=>['group_id','layer','direction','card_refs'].includes(k)),'ZIWEI_EVIDENCE_FIELDS');
      need(groups.some(g=>g.group_id===entry.group_id)&&!covered.has(entry.group_id),'ZIWEI_CANDIDATE_BINDING');covered.add(entry.group_id);
      need(directions.includes(entry.direction),'ZIWEI_CANDIDATE_DIRECTION');
      need(['origin',...(active==='decadal'?['decadal']:active==='yearly'?['decadal','yearly']:[])].includes(entry.layer),'ZIWEI_LAYER');
      need(Array.isArray(entry.card_refs)&&entry.card_refs.length>0,'ZIWEI_RULE_REQUIRED');
      need(new Set(entry.card_refs).size===entry.card_refs.length,'ZIWEI_RULE_BINDING');
      let hasQuestion=false;
      for(const ref of entry.card_refs){
        const card=knowledge_cards.find(card=>card.card_id+'@'+card.version===ref);
        need(card?.binding?.focus===focus&&card.binding.group_id===entry.group_id&&cited.has(ref),'ZIWEI_RULE_BINDING');
        need(['origin','decadal','yearly'].indexOf(card.binding.layer)<=['origin','decadal','yearly'].indexOf(entry.layer),'ZIWEI_LAYER');
        if(card.binding.role==='question'&&card.binding.layer===entry.layer)hasQuestion=true;
        for(const ref of card.fact_requirements)allowed.add(ref);
      }
      need(hasQuestion,'ZIWEI_QUESTION_RULE_REQUIRED');
      if(claim===primary)need(entry.layer===active,'ZIWEI_PRIMARY_LAYER');
    }
    need(cited.size>0&&[...cited].every(ref=>proof.candidates.some(p=>p.card_refs.includes(ref))),'ZIWEI_RULE_BINDING');
    need(Array.isArray(claim.basis_refs)&&claim.basis_refs.length>0&&claim.basis_refs.every(ref=>allowed.has(ref)),'ZIWEI_PRECISE_BASIS_REQUIRED');
    text(claim.counter_reading,'claim.counter_reading');
    need(Array.isArray(claim.conditions)&&claim.conditions.length>0,'ZIWEI_CONDITIONS_REQUIRED');
    if(claim===primary){
      need(covered.size===groups.length,'ZIWEI_CANDIDATE_COVERAGE');
      const ds=proof.candidates.map(p=>p.direction),conflict=ds.includes('supportive')&&ds.includes('cautionary');
      if(focus==='formal_authority'||conflict||ds.includes('unknown')){
        need(claim.direction==='unknown','ZIWEI_ABSTENTION_REQUIRED');
        need(draft.answer.tendency===undefined||plain(draft.answer.tendency)&&draft.answer.tendency.score===null,'ZIWEI_UNSCORABLE');
      } else if(new Set(ds).size>1)need(['mixed','unknown'].includes(claim.direction),'ZIWEI_CANDIDATE_DISAGREEMENT');
      else need(claim.direction===ds[0]||claim.direction==='unknown','ZIWEI_CANDIDATE_DIRECTION');
    }
  }
}
