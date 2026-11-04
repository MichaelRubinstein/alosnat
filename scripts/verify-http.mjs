import fs from 'node:fs/promises';
const pages=JSON.parse(await fs.readFile('src/data/pages.json','utf8'));
const origin=process.argv[2]||'http://localhost:4321';
const rows=[];const pending=[...pages.map(p=>p.path),'/design-templates/','/thank-you/'];
async function worker(){while(pending.length){const route=pending.shift();try{const response=await fetch(new URL(encodeURI(route),origin));const html=await response.text();rows.push({path:route,status:response.status,main:html.includes('id="main-content"'),header:html.includes('data-site-header')});}catch(e){rows.push({path:route,error:e.message});}}}
await Promise.all(Array.from({length:4},worker));
const failures=rows.filter(r=>r.status!==200||!r.main||!r.header);
const report={created:new Date().toISOString(),origin,requests:rows.length,failures};
await fs.mkdir('docs/verification',{recursive:true});await fs.writeFile('docs/verification/http.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(failures.length)process.exitCode=1;
