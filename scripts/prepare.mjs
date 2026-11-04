import fs from 'node:fs/promises';
const pages=JSON.parse(await fs.readFile('src/data/pages.json','utf8'));
const redirects=JSON.parse(await fs.readFile('src/data/redirects.json','utf8'));
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const xml=rows=>'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+rows.map(p=>`<url><loc>${escape('https://alosnat.com'+p.path)}</loc>${p.lastmod?'<lastmod>'+p.lastmod+'</lastmod>':''}</url>`).join('\n')+'\n</urlset>';
await fs.mkdir('public',{recursive:true});
const groups={pages:pages.filter(p=>!['product','article','product-category','blog-category','testimonials','testimonial'].includes(p.kind)),products:pages.filter(p=>p.kind==='product'),articles:pages.filter(p=>p.kind==='article'),categories:pages.filter(p=>['product-category','blog-category'].includes(p.kind)),testimonials:pages.filter(p=>['testimonials','testimonial'].includes(p.kind))};
const children=[];
for(const [name,rows]of Object.entries(groups)){const filename='sitemap-'+name+'.xml';await fs.writeFile('public/'+filename,xml(rows));children.push('https://alosnat.com/'+filename);}
await fs.writeFile('public/sitemap_index.xml','<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+children.map(u=>'<sitemap><loc>'+u+'</loc></sitemap>').join('')+'</sitemapindex>');
await fs.writeFile('public/sitemap.xml',xml(pages));
await fs.writeFile('public/robots.txt','User-agent: *\nAllow: /\nDisallow: /design-templates/\n\nSitemap: https://alosnat.com/sitemap_index.xml\n');
await fs.writeFile('public/search-index.json',JSON.stringify(pages.map(p=>({path:p.path,title:p.heading,description:p.summary||p.description,category:p.category})).filter(p=>p.path!=='/')));
const repair={from:'/prodact-department/aloe-vera-drinks/',to:'/prodact-department/aloe-vera-gel-drink/'};
await fs.writeFile('public/_redirects',[...redirects,repair].filter(r=>!pages.some(p=>p.path===r.from)).map(r=>`${encodeURI(r.from)} ${encodeURI(r.to)} 301`).join('\n')+'\n');
await fs.writeFile('public/_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n/media/*\n  Cache-Control: public, max-age=31536000, immutable\n/design/*\n  Cache-Control: public, max-age=31536000, immutable\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n');
console.log('Prepared sitemaps and search index for',pages.length,'content pages.');
