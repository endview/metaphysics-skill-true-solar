// SPDX-License-Identifier: AGPL-3.0-only
// Topic evidence for general readings. Focused career and domain-only paths remain separate.
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {clone,need,pointer,parseStrictJson} from './_runtime/common.mjs';
import {selectPackagedKnowledge,validateReadingBindings} from './_runtime/knowledge.mjs';
const activeFor=scope=>({annual_cycle:'yearly',multi_year_stage:'decadal'}[scope]??'origin');
const layersFor=active=>active==='yearly'?['origin','decadal','yearly']:active==='decadal'?['origin','decadal']:['origin'];

function topicRefs(payload,g,rule,layer) {
  const group=payload.candidates.groups[g],palaces=group.facts.origin.palaces,prefix=`/candidates/groups/${g}/facts`,refs=new Set(),names=new Set();
  const add=ref=>{pointer(payload,ref);refs.add(ref);};
  for(const current of layersFor(layer)) {
    const facts=group.facts[current],map=current==='origin'?palaces:facts.palace_names,indices=new Set();
    const targetId=rule.id==='relationships'?'spouse':rule.id==='resources'?'wealth':'career';
    const target=map.find(p=>p.id===targetId);need(target,'ZIWEI_PALACE_MISSING');
    const ri=facts.relations.findIndex(r=>r.target.index===target.index);need(ri>=0,'ZIWEI_RELATION_MISSING');
    for(const key of ['target','opposite','wealth','career']) {
      add(`${prefix}/${current}/relations/${ri}/${key}`);indices.add(facts.relations[ri][key].index);
    }
    for(const id of rule.targets){const p=map.find(p=>p.id===id);need(p,'ZIWEI_PALACE_MISSING');indices.add(p.index);}
    for(const p of palaces)if(p.is_body_palace)indices.add(p.index);
    for(const index of indices) {
      const pos=palaces.findIndex(p=>p.index===index);need(pos>=0,'ZIWEI_PALACE_MISSING');
      const base=`${prefix}/origin/palaces/${pos}`,p=palaces[pos];
      for(const key of ['id','is_body_palace','stars/major','stars/minor','stars/adjective'])add(base+'/'+key);
      for(const type of ['major','minor','adjective'])for(const star of p.stars[type])names.add(star.name);
      if(current!=='origin') {
        const at=map.findIndex(p=>p.index===index);need(at>=0,'ZIWEI_PALACE_MISSING');
        add(`${prefix}/${current}/palace_names/${at}`);
      }
    }
    if(current!=='origin') {
      add(`${prefix}/${current}/applicability`);
      facts.transformations.forEach((change,i)=>{if(names.has(change.star.name))add(`${prefix}/${current}/transformations/${i}`);});
    }
  }
  return [...refs];
}
export async function selectGeneralKnowledge(root,payload,c,options) {
  if(options.domain!=='general'||c.analysis_scope==='structural_review')return null;
  const base=await selectPackagedKnowledge({root:fileURLToPath(root),method_id:'ziwei'},payload,c,options);
  const registry=parseStrictJson(await fs.readFile(new URL('knowledge/reading-rules.json',root),'utf8'));
  need(registry.schema==='ziwei.reading-rules.v1','ZIWEI_READING_RULE_SCHEMA');
  const active=activeFor(c.analysis_scope),cards=[...base.cards];
  payload.candidates.groups.forEach((group,g)=>{
    for(const layer of layersFor(active))for(const rule of registry.rules) {
      if(rule.id==='time-layers'&&layer==='origin')continue;
      const refs=topicRefs(payload,g,rule,layer);
      cards.push({card_id:`ziwei.reading.${rule.id}.${layer}.g${g}.${group.chart_hash.slice(7)}`,version:registry.version,method:'ziwei',
        tradition_profile:'ziwei-topic-comparison-v1',review_status:'reviewed',review_scope:'Authored topic procedure and exact bindings; not empirical or expert certification.',
        sources:[{reference:'https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/references/reading-rules.md',locator:rule.id,license:'AGPL-3.0-only; project-authored procedure'}],
        meaning:rule.meaning+' 本卡解释层：'+layer+'；宫位和星曜存在仅开启比较，不自动给出方向。',
        prerequisites:[{op:'equals',pointer:`/candidates/groups/${g}/chart_hash`,value:group.chart_hash},
          ...refs.map(ref=>({op:'equals',pointer:ref,value:clone(pointer(payload,ref))}))],fact_requirements:refs,
        counter_readings:clone(rule.counter_readings),not_inferable:clone(rule.not_inferable),use_policy:rule.use_policy,scopes:[c.analysis_scope],
        binding:{role:'reading',candidate:group.group_id,layer,reading_rule:rule.id}});
    }
  });
  return {...base,cards,card_count:cards.length,read_count:2,requires_pagination:cards.length>base.suggested_context_limit,
    reading:{schema:'ziwei.reading-context.v1',active_layer:active,candidates:payload.candidates.groups.map(g=>g.group_id),
      limitation:'Topic procedures bind palace comparisons. They do not choose a direction or certify events; general is not a focused career proof.'}};
}
export function validateGeneralReading(args) {
  validateReadingBindings({...args,candidates:args.payload.candidates.groups.map(g=>g.group_id),active:activeFor(args.c.analysis_scope)});
}
