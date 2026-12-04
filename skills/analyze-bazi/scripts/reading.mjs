// SPDX-License-Identifier: AGPL-3.0-only
// Bind conditional procedures to existing native facts; never calculate a pattern or remedy.
import fs from 'node:fs/promises';
import path from 'node:path';
import {clone,digest,need,pointer,parseStrictJson} from './_runtime/common.mjs';
import {selectPackagedKnowledge,validateReadingBindings} from './_runtime/knowledge.mjs';
const activeFor=scope=>({annual_cycle:'yearly',multi_year_stage:'decadal'}[scope]??'origin');
const through=layer=>layer==='yearly'?['原局','大运','流年']:layer==='decadal'?['原局','大运']:['原局'];

function combinations(native,base,scopes) {
  const refs=[],allowed=new Set(native.pillars.filter(p=>scopes.includes(p.scope)).map(p=>p.location));
  for(const kind of ['heavenlyStemFiveCombinations','earthlyBranchSixCombinations'])
    native.relationships[kind].forEach((row,i)=>row.locationPairs.forEach((pair,j)=>{
      if(pair.every(loc=>allowed.has(loc)))refs.push(`${base}/relationships/${kind}/${i}/members`,`${base}/relationships/${kind}/${i}/locationPairs/${j}`);
    }));
  for(const kind of ['completeThreeHarmonies','completeThreeMeetings'])
    native.relationships[kind].forEach((row,i)=>{
      if(!row.locationsByMember.every(member=>member.locations.some(loc=>allowed.has(loc))))return;
      refs.push(`${base}/relationships/${kind}/${i}/members`);
      row.locationsByMember.forEach((member,j)=>{
        refs.push(`${base}/relationships/${kind}/${i}/locationsByMember/${j}/member`);
        member.locations.forEach((loc,k)=>{if(allowed.has(loc))refs.push(`${base}/relationships/${kind}/${i}/locationsByMember/${j}/locations/${k}`);});
      });
    });
  return [...new Set(refs)];
}
export async function selectBaziReading(root,payload,c,options) {
  if(['structural_review','calculation_review'].includes(c.analysis_scope))return null;
  const base=await selectPackagedKnowledge({root,method_id:'bazi'},payload,c,options);
  const registry=parseStrictJson(await fs.readFile(path.join(root,'knowledge/reading-rules.json'),'utf8'));
  need(registry.schema==='bazi.reading-rules.v1','BAZI_READING_RULE_SCHEMA');
  const active=activeFor(c.analysis_scope),layers=active==='origin'?['origin']:active==='decadal'?['origin','decadal']:['origin','decadal','yearly'];
  const cards=[...base.cards];
  for(const [chart,native] of Object.entries(payload.checks_by_chart))for(const layer of layers) {
    // An annual case can have no supplied dayun. Do not fabricate a decadal layer.
    if(layer==='decadal'&&!native.input.dayun)continue;
    const prefix='/checks_by_chart/'+chart,scopes=through(layer),refs=[prefix+'/dayMaster'],gods=[];
    native.pillars.forEach((p,i)=>{
      if(!scopes.includes(p.scope))return;
      refs.push(`${prefix}/pillars/${i}/heavenlyStem`,`${prefix}/pillars/${i}/earthlyBranch`);
      gods.push(p.heavenlyStem.tenGod,...p.earthlyBranch.hiddenStems.map(h=>h.tenGod));
    });
    const relations=combinations(native,prefix,scopes);
    for(const rule of registry.rules) {
      const match=rule.id==='food-wealth'?gods.includes('食神')&&gods.some(g=>['正财','偏财'].includes(g)):
        rule.id==='climate-strength'?'亥子丑巳午未'.includes(native.pillars[1].earthlyBranch.symbol):relations.length>0;
      if(!match)continue;
      const facts=[...refs,...(rule.id==='combine-transform'?relations:[])];
      cards.push({card_id:`bazi.reading.${rule.id}.${layer}.${chart}.${digest(native)}`,version:registry.version,method:'bazi',
        tradition_profile:rule.tradition_profile,review_status:'reviewed',review_scope:'Authored procedure and exact fact bindings; not empirical or expert certification.',
        sources:[{reference:'https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-bazi/references/reading-rules.md',locator:rule.id,license:'AGPL-3.0-only; project-authored procedure'}],
        meaning:rule.meaning+' 本卡解释层：'+layer+'；前提仅开启比较，不代表结论成立。',
        prerequisites:facts.map(ref=>({op:'equals',pointer:ref,value:clone(pointer(payload,ref))})),fact_requirements:facts,
        counter_readings:clone(rule.counter_readings),not_inferable:clone(rule.not_inferable),use_policy:rule.use_policy,
        scopes:[c.analysis_scope],binding:{role:'reading',candidate:chart,layer,reading_rule:rule.id}});
    }
  }
  return {...base,cards,card_count:cards.length,read_count:2,requires_pagination:cards.length>base.suggested_context_limit,
    reading:{schema:'bazi.reading-context.v1',active_layer:active,candidates:Object.keys(payload.checks_by_chart),
      limitation:'Procedures select questions and bind evidence; they do not automatically decide strength, pattern, profit or events.'}};
}
export function validateBaziReading(args) {
  validateReadingBindings({...args,candidates:Object.keys(args.payload.checks_by_chart),active:activeFor(args.c.analysis_scope)});
}
