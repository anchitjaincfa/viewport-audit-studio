export type EvidenceClass = 'native-screenshot' | 'browser-emulation' | 'owner-supplied' | 'demo-sample';
export type RunStatus = 'planned' | 'running' | 'completed' | 'blocked';
export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type FindingStatus = 'open' | 'reviewing' | 'resolved';
export type Stage = 'new' | 'contacted' | 'proposal' | 'won' | 'lost';
export type CoverageStatus = 'untested' | 'tested' | 'skipped' | 'blocked' | 'unsupported';
export const profiles = [{id:'duo-web-v1',version:'1.0',label:'Duo-inspired web viewport audit',limit:'Desktop Chromium widths only; no native, hinge, Safari, or hardware claim.'},{id:'native-upload-v1',version:'1.0',label:'Operator-supplied native evidence',limit:'Images and device details are supplied by the operator; no automatic device verification.'}] as const;
export const rules = [
  {id:'resize-reflow',title:'Content reflows across widths',fix:'Use flexible layout constraints and verify content remains reachable after resize.'},
  {id:'state-continuity',title:'Task state survives resize',fix:'Keep input, navigation and scroll state stable when the viewport changes.'},
  {id:'safe-area',requiresNative:true,title:'Controls avoid obscured areas',fix:'Keep essential controls clear of cutouts, overlays and safe-area insets.'},
  {id:'navigation',title:'Navigation stays usable',fix:'Adapt navigation density and placement without hiding core destinations.'},
  {id:'dialog',title:'Dialogs fit available space',fix:'Size and position dialogs to the current viewport and keep actions visible.'},
  {id:'keyboard',requiresNative:true,title:'Forms remain usable with keyboard',fix:'Keep focused fields and submit actions visible when the keyboard appears.'},
  {id:'touch-target',title:'Controls remain operable',fix:'Increase small targets and spacing around frequently used actions.'},
  {id:'media',title:'Images and media adapt',fix:'Constrain media to available space without clipping essential content.'},
  {id:'orientation',requiresNative:true,title:'Orientation changes preserve use',fix:'Reflow content and keep task state when orientation changes.'},
  {id:'text-scale',title:'Large text remains readable',fix:'Allow text to wrap and controls to expand without truncation.'}
] as const;
export const rulePackVersion='1.0';
export const scenarios = [['outer-portrait','Outer display · portrait'],['outer-landscape','Outer display · landscape'],['expanded-portrait','Expanded display · portrait'],['expanded-landscape','Expanded display · landscape'],['resize','In-place resize and state'],['keyboard','Keyboard and form overlays'],['navigation','Navigation and dialogs'],['text','Large text and focus'],['theme','Light and dark appearance'],['core','Core task completion']] as const;
export interface Client { id:string; name:string; email:string; company:string; notes:string; stage:Stage; }
export interface Project { id:string; clientId:string; name:string; url:string; platform:string; notes:string; createdAt:string; isDemo:boolean; checklist:Record<string,boolean>; profileId?:string; consentNote?:string; coverage?:Record<string,CoverageStatus>; coverageNotes?:Record<string,string>; }
export interface Evidence { id:string; projectId:string; title:string; screen:string; state:string; evidenceClass:EvidenceClass; runStatus:RunStatus; observedAt:string; notes:string; imageId?:string; source?:string; sha256?:string; }
export interface Finding { id:string; projectId:string; title:string; severity:Severity; status:FindingStatus; approved?:boolean; ruleId?:string; ruleVersion?:string; category:string; description:string; impact:string; recommendation:string; evidenceIds:string[]; }
export interface Data { version:1; clients:Client[]; projects:Project[]; evidence:Evidence[]; findings:Finding[]; selectedProjectId:string|null; }
export const checks = [
  ['intake','Confirm product URL, contact, and audit scope'],
  ['baseline','Record outer display baseline and navigation'],
  ['inner','Check expanded display and responsive layout'],
  ['transition','Check fold/unfold transition and persisted state'],
  ['orientation','Check portrait and landscape on each display'],
  ['multitask','Check resize and side-by-side multitasking'],
  ['inputs','Check keyboard, touch targets, and forms'],
  ['accessibility','Check text scaling, contrast, and screen reader flow'],
  ['evidence','Attach screenshots and label evidence class'],
  ['triage','Prioritize and verify findings'],
  ['report','Review report and proposal with client']
] as const;
export const id = () => Math.random().toString(36).slice(2,10) + Date.now().toString(36);
export const today = () => new Date().toISOString().slice(0,10);
export const cleanUrl = (value:string):string => { const raw=value.trim(); if(!raw) return ''; try { const u=new URL(raw.startsWith('http')?raw:'https://'+raw); return u.protocol==='http:'||u.protocol==='https:'?u.href:''; } catch { return ''; } };
export const blank = ():Data => ({version:1,clients:[],projects:[],evidence:[],findings:[],selectedProjectId:null});
export const demo = ():Data => {
  const client:Client={id:'demo-client',name:'Morgan Lee',email:'morgan@example.com',company:'Sample Commerce',notes:'Fictional example contact for exploring the studio.',stage:'proposal'};
  const project:Project={id:'demo-project',clientId:client.id,name:'Sample Commerce storefront',url:'https://example.com',platform:'Web app',notes:'Sample walkthrough. No real app or device was tested.',createdAt:today(),isDemo:true,checklist:{intake:true,baseline:true,inner:true,transition:true,triage:true}};
  const evidence:Evidence[]=[
    {id:'demo-e1',projectId:project.id,title:'Outer display product page',screen:'Outer display',state:'Portrait',evidenceClass:'demo-sample',runStatus:'completed',observedAt:today(),notes:'Illustrative entry. No screenshot captured.'},
    {id:'demo-e2',projectId:project.id,title:'Expanded product page',screen:'Inner display',state:'Expanded',evidenceClass:'demo-sample',runStatus:'completed',observedAt:today(),notes:'Illustrative entry. No screenshot captured.'}
  ];
  const findings:Finding[]=[
    {id:'demo-f1',projectId:project.id,title:'Product gallery may not reflow after expansion',severity:'high',status:'open',category:'Responsive layout',description:'Example hypothesis for a foldable audit. This is not a measured defect.',impact:'Potentially obscures purchase controls or leaves unused space.',recommendation:'Validate on a native device or simulator, then adapt gallery columns and sticky controls.',evidenceIds:['demo-e2']},
    {id:'demo-f2',projectId:project.id,title:'Filter sheet could cover primary action',severity:'medium',status:'reviewing',category:'Interaction',description:'Example hypothesis for demonstration only.',impact:'Users may need extra steps to complete a purchase.',recommendation:'Test the sheet at outer width and with the keyboard open.',evidenceIds:['demo-e1']}
  ];
  return {version:1,clients:[client],projects:[project],evidence,findings,selectedProjectId:project.id};
};
const key='viewport-audit-studio:v1';
export function validData(x:unknown):x is Data { if(!x||typeof x!=='object')return false; const v=x as Partial<Data>; return v.version===1&&Array.isArray(v.clients)&&Array.isArray(v.projects)&&Array.isArray(v.evidence)&&Array.isArray(v.findings)&&v.projects.every(p=>p&&typeof p.id==='string'&&typeof p.name==='string'&&p.checklist&&typeof p.checklist==='object')&&v.evidence.every(e=>e&&typeof e.id==='string'&&typeof e.projectId==='string'&&typeof e.evidenceClass==='string')&&v.findings.every(f=>f&&typeof f.id==='string'&&typeof f.projectId==='string'&&Array.isArray(f.evidenceIds)); }
export function load():Data { try { const raw=localStorage.getItem(key); if(!raw)return blank(); const x:unknown=JSON.parse(raw); return validData(x)?x:blank(); } catch { return blank(); } }
export function save(data:Data):boolean { try { localStorage.setItem(key,JSON.stringify(data)); return true; } catch { return false; } }
export const evidenceLabel=(v:EvidenceClass):string=>({'native-screenshot':'Operator-labeled native screenshot','browser-emulation':'Browser emulation','owner-supplied':'Owner supplied','demo-sample':'Sample only'}[v]);
export const readiness=(_data:Data,p:Project):{done:number,total:number,percent:number}=>{const done=checks.filter(([k])=>p.checklist[k]).length;return {done,total:checks.length,percent:Math.round(done/checks.length*100)}};
export const canClaimNative=(_items:Evidence[]):boolean=>false; // A user-uploaded image cannot verify native device behavior.
export const reportLabel=(p:Project,_items:Evidence[]):string=>p.isDemo?'SAMPLE REPORT — no real audit performed':'DRAFT REPORT — native behavior unverified';
const dbName='viewport-audit-studio-images';
const storeName='images';
export function imageDb():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const req=indexedDB.open(dbName,1);req.onupgradeneeded=()=>req.result.createObjectStore(storeName);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
export async function putImage(id:string,dataUrl:string):Promise<void>{const db=await imageDb();await new Promise<void>((resolve,reject)=>{const tx=db.transaction(storeName,'readwrite');tx.objectStore(storeName).put(dataUrl,id);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});db.close();}
export async function getImage(id:string):Promise<string|undefined>{const db=await imageDb();const result=await new Promise<string|undefined>((resolve,reject)=>{const tx=db.transaction(storeName,'readonly');const req=tx.objectStore(storeName).get(id);req.onsuccess=()=>resolve(req.result as string|undefined);req.onerror=()=>reject(req.error);});db.close();return result;}
export async function deleteImage(id:string):Promise<void>{const db=await imageDb();await new Promise<void>((resolve,reject)=>{const tx=db.transaction(storeName,'readwrite');tx.objectStore(storeName).delete(id);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);});db.close();}
export function readFile(file:File):Promise<string>{return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=()=>reject(reader.error);reader.readAsDataURL(file);});}
export async function optimizeImage(file:File):Promise<string>{const raw=await readFile(file);const image=new Image();await new Promise<void>((resolve,reject)=>{image.onload=()=>resolve();image.onerror=()=>reject(new Error('Image could not be read'));image.src=raw;});const scale=Math.min(1,1600/Math.max(image.width,image.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));const context=canvas.getContext('2d');if(!context)throw Error('Canvas unavailable');context.drawImage(image,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/jpeg',.82);}
export interface RunnerManifest { schemaVersion:number; evidenceClass?:string; runStatus?:string; target?:{origin?:string}; captures?:Array<{path?:string;state?:string;viewport?:unknown;screenshot?:string;sha256?:string}>; findings?:Array<{path?:string;state?:string;rule?:string;severity?:string;details?:string}>; finishedAt?:string; }
export function importManifest(data:Data,projectId:string,m:RunnerManifest):{evidence:number,findings:number} {
  const project=data.projects.find(p=>p.id===projectId);
  if(!project)throw Error('Select a valid project');
  if(m.schemaVersion!==1||m.evidenceClass!=='chromium-emulation'||!['complete','partial','blocked'].includes(m.runStatus||'')||!Array.isArray(m.captures)||!Array.isArray(m.findings))throw Error('Unsupported or incomplete manifest');
  const origin=m.target?.origin;
  if(!origin||new URL(project.url).origin!==origin)throw Error('Manifest origin does not match this project');
  if(m.captures.length>300||m.findings.length>300)throw Error('Manifest exceeds the import limit');
  const added:Evidence[]=[];
  for(const c of m.captures){
    if(!c||typeof c.path!=='string'||typeof c.state!=='string'||typeof c.screenshot!=='string'||typeof c.sha256!=='string'||!/^([a-f0-9]{64})$/i.test(c.sha256))throw Error('Invalid capture record');
    const viewport=c.viewport as {width?:number;height?:number}|undefined;
    if(!viewport||!Number.isFinite(viewport.width)||!Number.isFinite(viewport.height))throw Error('Invalid viewport');
    const source=[m.finishedAt||'',origin,c.path,c.state,c.screenshot].join('|');
    if(data.evidence.some(e=>e.source===source))throw Error('This manifest was already imported');
    added.push({id:id(),projectId,title:c.path+' — '+c.state,screen:viewport.width+' × '+viewport.height+' Chromium viewport',state:c.state,evidenceClass:'browser-emulation',runStatus:m.runStatus==='complete'?'completed':'blocked',observedAt:(m.finishedAt||today()).slice(0,10),notes:'Operator-imported manifest; screenshot hash is checked at import, but source provenance remains operator supplied. File: '+c.screenshot+'; SHA-256: '+c.sha256,sha256:c.sha256,source});
  }
  const fs:Finding[]=[];
  for(const item of m.findings){
    if(!item||typeof item.rule!=='string'||typeof item.details!=='string')throw Error('Invalid finding record');
    const severity=(['critical','high','medium','low'].includes(item.severity||'')?item.severity:'medium') as Severity;
    fs.push({id:id(),projectId,title:item.rule,severity,status:'open',approved:false,category:'Browser audit',description:item.details,impact:'Impact requires human review.',recommendation:'Reproduce and review before approval.',evidenceIds:added.filter(e=>e.state===item.state&&e.title.startsWith((item.path||'')+' — ')).slice(0,1).map(e=>e.id)});
  }
  data.evidence.push(...added);data.findings.push(...fs);
  return {evidence:added.length,findings:fs.length};
}
