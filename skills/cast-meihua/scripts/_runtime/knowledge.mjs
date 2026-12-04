// SPDX-License-Identifier: AGPL-3.0-only
// Select from packaged, source-locked cards. Uploaded JSON cannot register a trusted card.
import fs from 'node:fs/promises';import path from 'node:path';
import {clone,need,pointer,parseStrictJson,digest} from './common.mjs';
function matches(card,payload){try{return card.prerequisites.every(r=>r.op==='exists'?(pointer(payload,r.pointer),true):r.op==='equals'&&digest(pointer(payload,r.pointer))===digest(r.value));}catch{return false;}}
function expand(card,values){return JSON.parse(JSON.stringify(card).replace(/\{(chart|group|palace|layer)\}/g,(all,k)=>{need(Object.hasOwn(values,k),'KNOWLEDGE_SELECTOR');return values[k];}));}
function walk(value,fn){if(value&&typeof value==='object'){fn(value);for(const child of Object.values(value))walk(child,fn);}}
export async function selectKnowledge(profile,payload,c,{domain=null,max_cards=24}={}) {
  need(Number.isInteger(max_cards)&&max_cards>0&&max_cards<=128,'KNOWLEDGE_LIMIT');
  const frozen=(c.tasks?.find(t=>t.method===profile.method_id)?.method_inputs??c.method_inputs)?.interpretation?.domain;
  if(profile.method_id==='ziwei'&&frozen) {
    need(domain===null||domain===frozen,'KNOWLEDGE_DOMAIN_FROZEN');domain=frozen;
  }
  if(profile.selectKnowledge){
    const selected=await profile.selectKnowledge(payload,c,{domain,max_cards});
    if(selected!==null)return selected;
  }
  return selectPackagedKnowledge(profile,payload,c,{domain,max_cards});
}

// Method-owned procedures can extend the dictionary without copying its selector.
export async function selectPackagedKnowledge(profile,payload,c,{domain=null,max_cards=24}={}) {
  const data=parseStrictJson(await fs.readFile(path.join(profile.root,'knowledge/cards.json'),'utf8'),{maxBytes:1048576});
  need(data.schema==='metaphysics.knowledge-cards.v1','KNOWLEDGE_SCHEMA');const selected=[];
  for(const original of data.cards) {
    if(original.method!==profile.method_id||!original.scopes.includes(c.analysis_scope))continue;
    const candidates=[];
    if(profile.method_id==='bazi') {
      for(const chart of Object.keys(payload.checks_by_chart)){const card=expand(original,{chart});if(Object.keys(payload.checks_by_chart).length>1)card.card_id+='.'+chart;candidates.push(card);}
    } else if(profile.method_id==='meihua') {
      if(original.selector?.kind==='trigram' && ![payload.result.primary.upper.number,payload.result.primary.lower.number].includes(original.selector.number))continue;
      candidates.push(clone(original));
    } else {
      const layer={annual_cycle:'yearly',multi_year_stage:'decadal'}[c.analysis_scope]||'origin';
      payload.candidates.groups.forEach((g,group)=>{
        const selector=original.selector;
        const relevant=relatedPalaces(g.facts,domain,layer);
        if(selector.kind==='star') g.facts.origin.palaces.forEach((p,palace)=>{
          if(relevant&&!relevant.has(p.index))return;
          let present=false;walk(p.stars,x=>{if(x.name===selector.name)present=true;});
          if(present){const card=expand(original,{group,palace,layer});card.card_id+=`.g${group}.p${palace}`;
            card.prerequisites.push({op:'equals',pointer:`/candidates/groups/${group}/chart_hash`,value:g.chart_hash});
            candidates.push(card);}
        });
        else if(selector.kind==='domain'&&(!domain||domain==='general'||selector.domain===domain)) {
          const card=expand(original,{group,layer});card.card_id+=`.g${group}.${layer}`;candidates.push(card);
        } else if(selector.kind==='transformation') {
          let present=false;walk(g.facts[layer],x=>{if(x.label===selector.name||x.name===selector.name)present=true;});
          if(present&&relevant) {
            // A transformation is relevant when its star is in the selected field.
            const stars=new Set();walk(g.facts[layer],x=>{if(x.type?.label===selector.name&&x.star?.name)stars.add(x.star.name);});
            present=g.facts.origin.palaces.some(p=>{let found=false;if(relevant.has(p.index))walk(p.stars,x=>{if(stars.has(x.name)||x.transformation?.label===selector.name)found=true;});return found;});
          }
          if(present){const card=expand(original,{group,layer});card.card_id+=`.g${group}.${layer}`;candidates.push(card);}
        }
      });
    }
    for(const card of candidates)if(matches(card,payload))selected.push(card);
  }
  // Never silently trim away candidate groups; the caller chooses narrower fact references instead.
  return {cards:selected,scope:c.analysis_scope,domain,card_count:selected.length,read_count:1,
    suggested_context_limit:max_cards,requires_pagination:selected.length>max_cards,review_scope:'source_and_contract_only'};
}

// Additive guard: existing dictionary-only drafts keep their original contract.
// This checks evidence bindings, never the semantic truth of a conclusion.
export function validateReadingBindings({draft,knowledge_cards,candidates,active}) {
  if(draft.status!=='ok')return;
  for(const claim of draft.claims.filter(c=>c.nature==='traditional_interpretation')) {
    const cited=(claim.knowledge_card_refs??[]).map(ref=>knowledge_cards.find(card=>card.card_id+'@'+card.version===ref));
    const rules=cited.filter(card=>card?.binding?.role==='reading');
    if(!rules.length)continue;
    const allowed=new Set(rules.flatMap(card=>card.fact_requirements));
    need(claim.basis_refs?.length>0&&claim.basis_refs.every(ref=>allowed.has(ref)),'READING_PRECISE_BASIS_REQUIRED');
    textReading(claim);
    if(claim.claim_id===draft.answer?.primary_claim_id) {
      need(candidates.every(candidate=>rules.some(card=>card.binding.candidate===candidate&&card.binding.layer===active)),
        'READING_PRIMARY_COVERAGE');
    }
  }
}
function textReading(claim) {
  need(typeof claim.counter_reading==='string'&&claim.counter_reading.trim(),'READING_COUNTER_REQUIRED');
  need(Array.isArray(claim.conditions)&&claim.conditions.length>0&&claim.conditions.every(x=>typeof x==='string'&&x.trim()),'READING_CONDITIONS_REQUIRED');
}

function relatedPalaces(facts,domain,layer) {
  if(!domain||domain==='general')return null;
  const target={career:'career',relationships:'spouse',migration:'surface',resources:'wealth'}[domain];
  need(target,'KNOWLEDGE_DOMAIN');
  const selected=new Set();
  // Include the target's three directions/four correct positions at each active layer.
  for(const scope of new Set(['origin',layer])) {
    const mapping=scope==='origin'?facts.origin.palaces:facts[scope].palace_names;
    const index=mapping.find(p=>p.id===target)?.index;need(Number.isInteger(index),'KNOWLEDGE_PALACE');
    for(const delta of [0,4,6,8])selected.add((index+delta)%12);
  }
  const extras={career:['soul','surface','wealth'],relationships:['soul','spirit','friends'],migration:['soul','career','friends'],resources:['soul','career']}[domain];
  for(const p of facts.origin.palaces)if(extras.includes(p.id)||p.is_body_palace)selected.add(p.index);
  return selected;
}
