import productNames from '../data/product-names.json';
import {editorialPages} from './editorial-pages.mjs';
import source from '../data/pages.json';
import designAssets from '../data/design-assets.json';
import {load} from 'cheerio';
export interface Page{path:string;kind:string;template:string;title:string;heading:string;description:string;summary:string;image:string;imageAlt:string;category:string;purchaseUrl:string;links:{href:string;text:string}[];bodyHtml:string;text:string;lastmod:string;members:string[];}
export const pages=[...source,...editorialPages] as Page[];
export const paths={home:'/',products:'/products/',blog:'/my-blog-osnat-shemesh-schur-forever-israel/',about:'/forever-living-products-osnat-shemesh-schur/',contact:'/contact-me/',signup:'/join-now-forever-living/',business:'/the-business-opportunity/',testimonials:'/recommendations-/'};
export const whatsapp='https://wa.me/972546707001';
export const shop='https://flpil.co.il/?agent=38376';
export const signup='https://flpil.co.il/join-forever/?agent=38376';
export const shipping='https://flpil.co.il/מדיניות-משלוחים/';
export const returns='https://flpil.co.il/החזרות-והחלפות/';
export const design=designAssets;
export function media(url?:string|null){return url||'';}
// Embedded videos carry the same generic title from WordPress; name each after its page (WCAG 2.4.1, 4.1.2).
const escAttr=(t:string)=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
export function body(page:Page){return page.bodyHtml.replace(/title="vimeo נגן וידאו"/g,()=>`title="${escAttr('סרטון: '+shortTitle(page))}"`);}
export function findPage(path:string){return pages.find(p=>p.path===path);}
export function members(page:Page){const kind=page.kind==='product-category'?'product':page.kind==='blog-category'?'article':'testimonial';return pages.filter(p=>p.kind===kind&&(page.members.includes(p.path)||p.links.some(a=>a.href===page.path)));}
export function related(page:Page,count=3){const linked=page.links.map(a=>findPage(a.href)).filter((p):p is Page=>!!p&&p.kind===page.kind&&p.path!==page.path);const rest=pages.filter(p=>p.kind===page.kind&&p.path!==page.path);const matching=rest.filter(p=>p.category===page.category);const fallback=page.kind==='article'?rest:[];return [...new Map([...linked,...matching,...fallback].map(p=>[p.path,p])).values()].slice(0,count);}
export function excerpt(page:Page,count=150){return(page.summary||page.description||page.text).slice(0,count);}
export function testimonialQuote(page:Page){const $=load(page.bodyHtml);return $('.quote').text()||$('p').map((_,e)=>$(e).text()).get().sort((a,b)=>b.length-a.length)[0]||page.text;}
/** Neutral display names for product cards on hubs and guides (no claims from the old headings). */
export function productName(page:Page){return (productNames as Record<string,string>)[page.path] ?? shortTitle(page);}
export function shortTitle(page:Page){return page.heading.replace(/\s*\|\s*Alosnat/gi,'').trim();}
export function reading(page:Page){return Math.max(2,Math.ceil(page.text.length/1000));}
export function productInfo(page:Page){
 const $=load(page.bodyHtml,{},false);
 $('a[href=""]').each((_, element) => {
  const link = $(element);
  link.replaceWith(link.contents());
 });
 const highlights=$('ul').first().find('li').map((_,e)=>$(e).text().trim()).get().filter(Boolean).slice(0,3);
 const gallery=[...new Set([page.image,...$('img').map((_,e)=>$(e).attr('src')||'').get()])].filter(src=>src.startsWith('/'));
 const text=$('p').map((_,e)=>$(e).text()).get().join(' ');
 const size=text.match(/מכיל:\s*(\d+(?:[.,]\d+)?)\s*(מ"ל|מ״ל|ליטר|מיליליטר|גרם|ק"ג|ק״ג|טבליות|כמוסות|קפסולות|יחידות)/);
 const packSize=size?size[1]+' '+size[2]:'';
 const toc:{id:string;title:string}[]=[];
 $('h2,h3').each((i,e)=>{const title=$(e).text().trim();if(title){const id='detail-'+i;$(e).attr('id',id);toc.push({id,title});}});
 return{highlights,gallery,packSize,html:$.html(),toc};
}
