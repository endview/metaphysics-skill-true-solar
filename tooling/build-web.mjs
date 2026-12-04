// Build text-only reading guides from the maintained method references.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {sha256} from '../runtime-src/common.mjs';

const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const methods={
  'analyze-bazi':{title:'八字',refs:['analysis-workflow','reading-rules','ten-stems-and-ten-gods','branch-hidden-stems','relationships','charting-boundaries','compatibility']},
  'analyze-ziwei':{title:'紫微斗数',refs:['career-reading','reading-rules','domain-map','profiles','interpretation-workflow','candidate-sensitivity','facts-schema']},
  'cast-meihua':{title:'梅花易数',refs:['interpretation','protocol']},
  metaphysics:{title:'多方法编排',refs:['capability-registry','method-registry','topic-synthesis']}
};
const read=relative=>fs.readFile(path.join(root,relative),'utf8');
const sourceUrl=relative=>'https://github.com/endview/metaphysics-skill-true-solar/blob/main/'+relative;
const linkPattern=/\[([^\]]+)\]\(([^)]+)\)/g;
function portable(text,relative){
  return text.replace(linkPattern,(all,label,target)=>{
    if(/^(?:https?:|mailto:|#)/.test(target))return all;
    const resolved=path.posix.normalize(path.posix.join(path.posix.dirname(relative),target));
    return `[${label}](${sourceUrl(resolved)})`;
  });
}
export async function buildWebFiles(){
  const version=JSON.parse(await read('package.json')).version,files={},sources={};
  async function section(relative){const text=await read(relative);sources[relative]=sha256(text);return `<!-- source: ${relative} -->\n\n${portable(text,relative).trim()}`;}
  for(const [name,{title,refs}] of Object.entries(methods)){
    const blocks=[`# ${title}：网页读盘指引\n\n版本 ${version}。本文件供只能读文本的 AI 聊天使用，是规则资料，不是一次排盘结果。已安装工具的宿主应使用原 Skill。\n\n来源为本仓库的维护文档，按 AGPL-3.0-only 分发；第三方资料归属沿用 [NOTICE](${sourceUrl('NOTICE.md')})。`,
      await section('docs/web-reading.md'),await section('docs/answer-guide.md')];
    for(const ref of refs)blocks.push(await section(`skills/${name}/references/${ref}.md`));
    if(name!=='metaphysics'){
      const relative=`skills/${name}/knowledge/cards.json`,raw=await read(relative);sources[relative]=sha256(raw);
      const cards=JSON.parse(raw).cards;
      const common=[...new Set(cards.flatMap(card=>[...card.counter_readings,...card.not_inferable]))];
      blocks.push('## 知识卡与边界\n\n这些短卡提供有来源的解释主题，不是预测规则。只选与本盘和问题有关的卡；不可只因一颗星或一个主题就给事件结论。来源审阅不是经验效度认证。\n\n'+common.map(s=>'- '+s).join('\n'));
      for(const card of cards){
        const conditions=card.prerequisites.filter(p=>p.op==='equals').map(p=>p.pointer+' = '+JSON.stringify(p.value));
        blocks.push(`### ${card.card_id}\n\n${card.selector?JSON.stringify(card.selector):conditions.join('; ')}\n\n${card.meaning}\n\n`+card.sources.map(s=>`来源：[${s.locator}](${s.reference})。${s.license}`).join('\n'));
      }
      blocks.push(await section(`skills/${name}/knowledge/SOURCES.md`));
      if(['analyze-bazi','analyze-ziwei'].includes(name)){
        const relative=`skills/${name}/knowledge/reading-rules.json`,raw=await read(relative);sources[relative]=sha256(raw);
        blocks.push('## 条件比较程序\n\n项目编写的读法。前提只开启比较，不等于格局成立或事件发生；无工具时按可见盘面核对，不伪造程序卡实例。');
        for(const rule of JSON.parse(raw).rules)blocks.push('### '+rule.id+'\n\n'+(rule.trigger??'取证宫位：'+rule.targets.join(', '))+'\n\n'+rule.meaning+'\n\n'+
          [...rule.counter_readings,...rule.not_inferable,rule.use_policy].map(s=>'- '+s).join('\n'));
      }
      if(name==='analyze-ziwei'){
        const relative='skills/analyze-ziwei/knowledge/career-rules.json',raw=await read(relative);sources[relative]=sha256(raw);
        blocks.push('## 事业问题规则\n\n项目编写的比较程序，不是古籍组合断语或成功率模型。');
        for(const rule of JSON.parse(raw).rules)blocks.push('### '+rule.focus+'\n\n'+rule.task+'\n\n'+rule.meaning+'\n\n'+
          [...rule.counter_readings,...rule.not_inferable,...rule.stop_conditions].map(s=>'- '+s).join('\n'));
      }
    }
    files[`${name}.md`]=blocks.join('\n\n---\n\n')+'\n';
  }
  files['INSTRUCTIONS.md']=`# 网页入口指令\n\n版本 ${version}。选择同目录中对应方法的 Markdown，上传为知识文件或粘贴到当前聊天，再提供问题和盘面。文件过长时，优先使用项目知识库或按章节提供。\n\n可复制的指令：\n\n> 请按我提供的方法文件解读已有盘面。先从原话判断全盘、专题或单事：全盘先给总断，再覆盖有依据的事业、财务、关系和阶段等不同结论；专题围绕领域；单事直接答选项。给具体依据、最强反证、改判条件和可用的下一步，没有依据就明确缺项。多方法按主题说明第二方法新增的条件或反证。无执行工具不要声称重新排盘或校验；只补问真正缺的字段，追问复用同一盘。\n\n八字用 analyze-bazi.md；紫微用 analyze-ziwei.md；梅花用 cast-meihua.md。多方法用 metaphysics.md 协调，并分别提供各方法盘面。上传文件不代表模型已完整读取，也不代表产品原生支持 Skill。\n`;
  const manifest={version,kind:'text_reading_guides',sources,files:Object.fromEntries(Object.entries(files).map(([name,text])=>[name,{sha256:sha256(text),bytes:Buffer.byteLength(text)}]))};
  files['manifest.json']=JSON.stringify(manifest,null,2)+'\n';return files;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const check=process.argv.includes('--check'),files=await buildWebFiles();
  if(!check)await fs.mkdir(path.join(root,'web'),{recursive:true});
  for(const [name,text] of Object.entries(files)){
    const target=path.join(root,'web',name);
    if(check){if(await fs.readFile(target,'utf8')!==text)throw new Error('Web guide drift: '+name);}
    else await fs.writeFile(target,text);
  }
  console.log(`${check?'Verified':'Generated'} four web guides, instructions and source manifest`);
}
