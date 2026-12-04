#!/usr/bin/env python3
"""Run each real ZIP in a clean directory, with network APIs denied to the process."""
from pathlib import Path
from tempfile import TemporaryDirectory
import hashlib,json,os,stat,subprocess,zipfile
root=Path(__file__).resolve().parents[1];node=subprocess.check_output(['node','-p','process.execPath'],text=True).strip()
inputs=json.loads(subprocess.check_output([node,'--input-type=module','-e',"import {reviewInput} from './tests/fixtures/synthetic/native-inputs.mjs';import {ziweiReview} from './tests/fixtures/synthetic/ziwei-input.mjs';import {fullInput} from './tests/fixtures/synthetic/reading-v1.4.mjs';console.log(JSON.stringify({bazi:reviewInput('bazi'),meihua:reviewInput('meihua'),ziwei:ziweiReview(),readings:{bazi:fullInput('bazi'),ziwei:fullInput('ziwei')}}));"],cwd=root,text=True))
checks=json.loads((root/'reports/skill-package-checks.json').read_text());build=json.loads((root/'reports/build-report.json').read_text());report={'scope':'actual four ZIPs, clean directories, synthetic native CLI; not product installation or model evaluation','source_digest':checks['source_digest'],'packages':{}}
for name,entry in build['packages'].items():
 archive=root/entry['archive'];expected=checks['packages'][name]['files'];method={'analyze-bazi':'bazi','analyze-ziwei':'ziwei','cast-meihua':'meihua'}.get(name)
 with TemporaryDirectory(prefix='metaphysics-package-qa-') as temp:
  temp=Path(temp).resolve()
  with zipfile.ZipFile(archive) as z:
   names=z.namelist();assert len(names)==len(set(names)) and sum(e.file_size for e in z.infolist())<=25*1024*1024
   for e in z.infolist():
    p=Path(e.filename);assert not p.is_absolute() and '..' not in p.parts and p.parts[0]==name and not stat.S_ISLNK(e.external_attr>>16)
   assert set(names)=={name+'/'+x for x in expected} and z.testzip() is None
   for relative,digest in expected.items():assert hashlib.sha256(z.read(name+'/'+relative)).hexdigest()==digest
   z.extractall(temp)
  directory=temp/name
  def snapshot():return {p.relative_to(directory).as_posix():hashlib.sha256(p.read_bytes()).hexdigest() for p in directory.rglob('*') if p.is_file()}
  before=snapshot()
  deny=temp/'deny-network.cjs';deny.write_text("const fail=()=>{throw Error('NETWORK_DISABLED_IN_PACKAGE_QA')};for(const n of ['net','http','https','tls','dgram']){const m=require('node:'+n);for(const k of ['connect','createConnection','request','get','createSocket'])if(typeof m[k]==='function')m[k]=fail;}global.fetch=fail;")
  env={'PATH':str(Path(node).parent),'LANG':'C.UTF-8','TZ':'UTC','NODE_OPTIONS':'--require='+str(deny)}
  # Windows needs its system and temporary-directory paths even in a minimal env.
  if os.name=='nt':
   for key in ('SystemRoot','WINDIR','TEMP','TMP'):
    if key in os.environ:env[key]=os.environ[key]
  if method:
   req={'op':'review','input':inputs[method]};run=subprocess.run([node,'scripts/run-verified.mjs'],cwd=directory,input=json.dumps(req)+'\n'+json.dumps(req)+'\n',capture_output=True,text=True,timeout=35,env=env)
   assert run.returncode==0,run.stderr;out=[json.loads(x) for x in run.stdout.splitlines()];assert len(out)==2 and all(x['status']=='ok' for x in out),(run.stdout,run.stderr)
   a,b=[x['result'] for x in out];assert a['execution_record']['exit_code']==0 and a['execution_record']['run_id']==b['execution_record']['run_id'] and b['reused']
   assert a['bundle']['child_result']['method_id']==method and a['bundle']['child_result']['schema_version']=='metaphysics.standard-child.v1'
   bad=json.loads(json.dumps(req));bad['input']['analysis_scope']='outcome_prediction'
   reject=subprocess.run([node,'scripts/run-verified.mjs','--once'],cwd=directory,input=json.dumps(bad)+'\n',capture_output=True,text=True,timeout=35,env=env)
   assert reject.returncode==2 and json.loads(reject.stdout)['code']=='INPUT_PREFLIGHT_FAILED'
   specifics={'native_exit_code':0,'successful_run_reused':True,'unsupported_prediction_scope_rejected':True}
   if method in ('bazi','ziwei'):
    reading_script="""
import fs from 'node:fs';
import {createProfile} from './scripts/profile.mjs';
import {ReviewSession} from './scripts/_runtime/session-host.mjs';
const input=JSON.parse(fs.readFileSync(0,'utf8')),session=new ReviewSession(await createProfile());
const subject_ref=session.store.registerSubject('Synthetic');
const event_ref=session.store.registerEvent(subject_ref,'Synthetic',{reason:'Independent conditional reading ZIP check'});
const c=session.open({...input,subject_ref,event_ref,proposition_id:'synthetic-reading'}),q={case_id:c.case_id,task_id:c.tasks[0].task_id};
await session.handle({op:'compute',...q});
const knowledge=await session.handle({op:'knowledge',...q}),draft=session.factDraft(q.case_id,q.task_id);
const rules=knowledge.cards.filter(c=>c.binding?.role==='reading'&&c.binding.layer===knowledge.reading.active_layer);
const rule=rules[0];if(!rule)throw Error('Conditional rules missing from standalone ZIP');
draft.claims.push({claim_id:'main',nature:'traditional_interpretation',binding:draft.binding,text:'Synthetic contract-only conditional reading.',direction:'mixed',basis_refs:rule.fact_requirements,knowledge_card_refs:[rule.card_id+'@'+rule.version],counter_reading:'Synthetic competing reading.',conditions:['Synthetic condition.']});
draft.answer={primary_claim_id:'main',counter_reading:'Synthetic competing reading.',change_conditions:['Synthetic change condition.'],next_step_claim_id:null};
await session.handle({op:'finalize',...q,draft});
draft.claims.at(-1).text+=' Revised without a second cast.';await session.handle({op:'finalize',...q,draft});
console.log(JSON.stringify({layer:knowledge.reading.active_layer,candidates:knowledge.reading.candidates.length,runs:session.store.records(c.case_id).length,revisions:session.store.interpretationHistory(c.case_id,q.task_id).length}));
"""
    reading=subprocess.run([node,'--input-type=module','-e',reading_script],cwd=directory,input=json.dumps(inputs['readings'][method]),capture_output=True,text=True,timeout=35,env=env)
    assert reading.returncode==0,(reading.stdout,reading.stderr)
    assert json.loads(reading.stdout)=={'layer':'yearly','candidates':1,'runs':1,'revisions':2}
    specifics['conditional_reading_roundtrip']=True
   if method=='ziwei':
    focused_script="""
import fs from 'node:fs';
import {createProfile} from './scripts/profile.mjs';
import {ReviewSession} from './scripts/_runtime/session-host.mjs';
const input=JSON.parse(fs.readFileSync(0,'utf8'));
input.analysis_scope='traditional_structure';input.criteria='Synthetic focused comparison only';
input.method_inputs.interpretation={domain:'career',focus:'role_fit'};
const session=new ReviewSession(await createProfile()),subject_ref=session.store.registerSubject('Synthetic');
const event_ref=session.store.registerEvent(subject_ref,'Synthetic',{reason:'Independent clean ZIP check'});
const c=session.open({...input,subject_ref,event_ref,proposition_id:'synthetic-focused'}),q={case_id:c.case_id,task_id:c.tasks[0].task_id};
await session.handle({op:'compute',...q});
const knowledge=await session.handle({op:'knowledge',...q}),draft=session.factDraft(q.case_id,q.task_id);
const rule=knowledge.cards.find(c=>c.binding?.role==='question'&&c.binding.layer==='origin'),ref=rule.card_id+'@'+rule.version;
draft.claims.push({claim_id:'main',nature:'traditional_interpretation',binding:draft.binding,text:'Synthetic contract-only comparison.',direction:'mixed',basis_refs:rule.fact_requirements,knowledge_card_refs:[ref],counter_reading:'Synthetic competing reading.',conditions:['Synthetic condition.'],ziwei_evidence:{candidates:[{group_id:rule.binding.group_id,layer:'origin',direction:'mixed',card_refs:[ref]}]}});
draft.answer={primary_claim_id:'main',counter_reading:'Synthetic competing reading.',change_conditions:['Synthetic change condition.'],next_step_claim_id:null};
const bundle=await session.handle({op:'finalize',...q,draft}),packet=await session.handle({op:'reading_packet',...q});
console.log(JSON.stringify({schema:knowledge.evidence.schema,proof:bundle.claim_provenance.at(-1).ziwei_evidence.candidates.length,focus:packet.focus,runs:session.store.records(c.case_id).length}));
"""
    focused=subprocess.run([node,'--input-type=module','-e',focused_script],cwd=directory,input=json.dumps(inputs[method]),capture_output=True,text=True,timeout=35,env=env)
    assert focused.returncode==0,(focused.stdout,focused.stderr)
    assert json.loads(focused.stdout)=={'schema':'ziwei.question-evidence.v1','proof':1,'focus':'role_fit','runs':1}
    specifics['focused_career_roundtrip']=True
  else:
   req={'op':'run','input':{'request_id':'qa','subject_ref':'s','event_ref':'e','proposition_id':'p','question':'Synthetic review','criteria':'Structural only','methods':['bazi'],'inputs':{'bazi':inputs['bazi']}}}
   run=subprocess.run([node,'scripts/route.mjs'],cwd=directory,input=json.dumps(req)+'\n',capture_output=True,text=True,timeout=15,env=env)
   assert run.returncode==0,run.stderr;out=json.loads(run.stdout);assert out['status']=='ok' and out['result']['uncompleted'][0]['status']=='unavailable' and out['result']['completed_methods']==[]
   specifics={'standalone_capability_check':True,'missing_child_not_simulated':True,'no_sibling_directory_assumption':True}
  assert snapshot()==before
  report['packages'][name]={'zip_sha256':hashlib.sha256(archive.read_bytes()).hexdigest(),'bytes':archive.stat().st_size,'file_count':len(expected),'all_file_hashes_match':True,'clean_directory_cli':'passed','network_api_denial_in_host':True,'package_unmodified':True,'chatgpt_installation_tested':False,**specifics}
(root/'reports/zip-smoke.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
