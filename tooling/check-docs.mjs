import fs from 'node:fs/promises';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const files=['README.md','AGENTS.md',...(await fs.readdir(path.join(root,'docs'))).filter(n=>n.endsWith('.md')).map(n=>'docs/'+n),...(await fs.readdir(path.join(root,'web'))).filter(n=>n.endsWith('.md')).map(n=>'web/'+n)];
let links=0;
for(const relative of files){
 const text=await fs.readFile(path.join(root,relative),'utf8');
 const targets=[...text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g),...text.matchAll(/\bsrc="([^"]+)"/g)];
 for(const [,target] of targets){
  if(/^(?:https?:|mailto:|#)/.test(target))continue;
  const file=decodeURIComponent(target.split('#')[0]);if(!file)continue;
  await fs.access(path.resolve(root,path.dirname(relative),file));links++;
 }
}
console.log(`Verified ${links} local links across ${files.length} current documentation files`);
