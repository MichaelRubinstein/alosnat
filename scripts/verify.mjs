import fs from 'node:fs/promises';
import path from 'node:path';
import {load} from 'cheerio';
import {editorialPages} from '../src/lib/editorial-pages.mjs';
const redirects=JSON.parse(await fs.readFile('src/data/redirects.json','utf8'));
const migrated=new Set(redirects.filter(rule=>rule.from.startsWith('/recommendations-/')).map(rule=>rule.from));
const imported=JSON.parse(await fs.readFile('src/data/pages.json','utf8'));
const pages=[...imported.filter(page=>!migrated.has(page.path)),...editorialPages];
const topics=JSON.parse(await fs.readFile('src/data/topics.json','utf8'));
const topicRoutes=[{path:'/solutions/',kind:'solutions'},...topics.flatMap(topic=>[{path:'/'+topic.slug+'/',kind:'topic',guides:(topic.guides??[]).length},...(topic.guides??[]).map(guide=>({path:'/'+topic.slug+'/'+guide.slug+'/',kind:'guide',questions:(guide.questions??[]).length}))])];
const assignments=JSON.parse(await fs.readFile('src/data/page-templates.json','utf8'));
assignments.push(...editorialPages.map(({path,template})=>({path,template})));
const errors=[];const warnings=[];const files=[];const seen=new Set();let header='';let narrativeBlocks=0;
const output=p=>path.join('dist',decodeURI(p).replace(/^\//,''),p.endsWith('.html')?'':'index.html');
// Pages whose imported text was replaced on purpose (1.12.2026: the old About text made disease claims and unverified counts).
const replacedNarrative=new Set(['/forever-living-products-osnat-shemesh-schur/']);
const norm=s=>s.replace(/\s+/g,'').replace(/\u00a0/g,'');
async function walk(dir){for(const e of await fs.readdir(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())await walk(p);else if(p.endsWith('.html'))files.push(p);}}
await walk('dist');
for(const page of pages){
 try{
  const raw=await fs.readFile(output(page.path),'utf8');const $=load(raw);
  if(assignments.find(p=>p.path===page.path)?.template!==page.template)errors.push('Template assignment mismatch: '+page.path);
  if($('main').attr('data-template')!==page.template)errors.push('Wrong rendered template: '+page.path);
  if(['product','article','about','page','business','signup','testimonial'].includes(page.kind)&&!replacedNarrative.has(page.path)){
   const source=load(page.bodyHtml);const rendered=norm($('main').text());
   source('p,li').each((_,e)=>{const text=source(e).text().trim();if(text.length>=90){narrativeBlocks++;if(!rendered.includes(norm(text)))errors.push('Missing narrative block: '+page.path+' '+text.slice(0,65));}});
  }
 }catch(e){errors.push('Missing page: '+page.path+' '+e.message);}
}
{const {buildCaddyfile}=await import('./make-caddyfile.mjs');let cf='';try{cf=await fs.readFile('Caddyfile','utf8');}catch{}if(cf!==buildCaddyfile())errors.push('Caddyfile is missing or out of date: run node scripts/make-caddyfile.mjs (Railway serves with Caddy and ignores _redirects/_headers)');}
const sitemap=await fs.readFile('dist/sitemap.xml','utf8');for(const p of pages)if(!sitemap.includes('https://alosnat.com'+p.path))errors.push('Missing sitemap URL: '+p.path);
let topicPagesChecked=0;
for(const route of topicRoutes){
 try{
  const $=load(await fs.readFile(output(route.path),'utf8'));topicPagesChecked++;
  if(!$('main#main-content').length)errors.push('Missing main content: '+route.path);
  if(!sitemap.includes('https://alosnat.com'+route.path))errors.push('Missing sitemap URL: '+route.path);
  if(route.kind==='topic'){const links=new Set($('main a[href]').map((_,a)=>$(a).attr('href')).get());for(const guide of topicRoutes.filter(r=>r.kind==='guide'&&r.path.startsWith(route.path)))if(!links.has(guide.path)&&!links.has('https://alosnat.com'+guide.path))errors.push('Topic does not link its guide: '+route.path+' -> '+guide.path);}
  if(route.kind==='guide'&&route.questions){const types=$('script[type="application/ld+json"]').map((_,e)=>$(e).text()).get().join(' ');if(!types.includes('"FAQPage"'))errors.push('Guide with questions lacks FAQPage JSON-LD: '+route.path);}
 }catch(e){errors.push('Missing page: '+route.path+' '+e.message);}
}
for(const file of files){
 const raw=await fs.readFile(file,'utf8');const $=load(raw);if($('meta[http-equiv="refresh"]').length)continue;
 const reference=file.includes('design-templates');
 if(!reference&&$('h1').length!==1)errors.push(file+': expected one h1, got '+$('h1').length);
 if(!$('title').text().trim()||!$('meta[name="description"]').attr('content'))errors.push(file+': missing metadata');
 if($('html').attr('dir')!=='rtl'||!$('link[rel="canonical"]').length)errors.push(file+': missing RTL or canonical');
 if($('[data-site-header]').length!==1)errors.push(file+': missing shared header');
 const markup=$('[data-site-header]').toString().replace(/ aria-current="page"/g,'');if(!header)header=markup;else if(markup!==header)errors.push(file+': inconsistent shared header');
 for(const e of $('img,script[src],link[rel="stylesheet"]')){
  const src=$(e).attr(e.name==='link'?'href':'src')||'';
  if(!src){errors.push(file+': empty asset');continue;}
  if(e.name==='img'&&!$(e).attr('alt')&&$(e).attr('alt')!=='')errors.push(file+': missing image alternative');
  if(e.name==='img'&&/^https?:/.test(src))errors.push(file+': nonlocal image');
  if(src.startsWith('/')&&!seen.has(src)){seen.add(src);try{const stat=await fs.stat(path.join('dist',decodeURI(src.split('?')[0])));if(!stat.size)errors.push('Empty asset: '+src);}catch{errors.push('Missing asset: '+src);}}
 }
 for(const a of $('a[href]')){
  const href=$(a).attr('href');if(!href||href.startsWith('#')||/^(tel:|mailto:)/.test(href))continue;
  const u=new URL(href,'https://alosnat.com');if(u.hostname!=='alosnat.com')continue;
  const target=/\.[a-z0-9]{2,5}$/i.test(u.pathname)?path.join('dist',decodeURI(u.pathname)):output(u.pathname);
  try{await fs.access(target);}catch{errors.push(file+': broken link '+href);}
 }
}
for(const p of pages.filter(p=>p.kind==='testimonial'))if(p.text.length<80)errors.push('Missing testimonial narrative: '+p.path);
const report={created:new Date().toISOString(),contentPages:pages.length,topicPages:topicRoutes.length,topicPagesChecked,productPages:pages.filter(p=>p.kind==='product').length,htmlOutputs:files.length,templateAssignments:assignments.length,localAssetsChecked:seen.size,narrativeBlocksChecked:narrativeBlocks,sharedHeaderConsistent:!errors.some(e=>e.includes('header')),errors:[...new Set(errors)],warnings};
await fs.mkdir('docs/verification',{recursive:true});await fs.writeFile('docs/verification/build.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(errors.length)process.exitCode=1;
