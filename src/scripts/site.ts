export {};
const menu=document.querySelector<HTMLButtonElement>('.menu-toggle');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));document.querySelector('#main-nav')?.classList.toggle('is-open',open);});
document.querySelectorAll('#main-nav a').forEach(a=>a.addEventListener('click',()=>{menu?.setAttribute('aria-expanded','false');document.querySelector('#main-nav')?.classList.remove('is-open');}));
// Escape closes the open phone menu and puts focus back on its button (WCAG 2.1.1, 2.4.3).
document.addEventListener('keydown',event=>{if(event.key!=='Escape'||menu?.getAttribute('aria-expanded')!=='true')return;menu.setAttribute('aria-expanded','false');document.querySelector('#main-nav')?.classList.remove('is-open');menu.focus();});
document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const text=`שלום אסנת, שמי ${data.get('name')}.\nטלפון: ${data.get('phone')}\n${data.get('email')?'אימייל: '+data.get('email')+'\n':''}${data.get('topic')?'נושא: '+data.get('topic')+'\n':''}${data.get('message')||''}`;window.open('https://wa.me/972546707001?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');}));
const contactDrawer=document.querySelector<HTMLDialogElement>('.contact-drawer');
let contactOpener:HTMLElement|null=null;
// Any element with data-open-contact opens the drawer, anywhere on the page; data-subject travels into the message.
document.addEventListener('click',event=>{const button=(event.target as Element).closest<HTMLElement>('[data-open-contact]');if(!button||!contactDrawer)return;event.preventDefault();contactOpener=button;const topic=contactDrawer.querySelector<HTMLInputElement>('input[name="topic"]');if(topic)topic.value=button.dataset.subject||'';contactDrawer.showModal();contactDrawer.querySelector<HTMLInputElement>('input[name="name"]')?.focus();});
// Letter to Osnat: the visitor's sentence becomes a WhatsApp message they review before sending.
document.querySelectorAll<HTMLFormElement>('[data-letter]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const text=`שלום אסנת, יש לי שאלה על ${form.dataset.letter}.
השאלה היא ${data.get('for')}.
מה שמעסיק אותי: ${data.get('worry')}`;window.open('https://wa.me/972546707001?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');}));
contactDrawer?.querySelector('[data-close-contact]')?.addEventListener('click',()=>contactDrawer.close());
contactDrawer?.addEventListener('click',event=>{if(event.target===contactDrawer)contactDrawer.close();});
contactDrawer?.addEventListener('close',()=>contactOpener?.focus());
document.querySelectorAll<HTMLElement>('[data-filter-grid]').forEach(section=>{const input=section.querySelector<HTMLInputElement>('[data-filter-input]');const select=section.querySelector<HTMLSelectElement>('[data-filter-category]');const cards=[...section.querySelectorAll<HTMLElement>('[data-card]')];const update=()=>{const term=(input?.value||'').trim().toLocaleLowerCase('he');let visible=0;cards.forEach(card=>{const match=(card.dataset.search||'').toLocaleLowerCase('he').includes(term)&&(!select?.value||card.dataset.category===select.value);card.hidden=!match;if(match)visible++;});const count=section.querySelector('[data-filter-count]');if(count)count.textContent=`${visible} תוצאות`;const empty=section.querySelector<HTMLElement>('[data-empty]');if(empty)empty.hidden=visible!==0;};input?.addEventListener('input',update);select?.addEventListener('change',update);});
interface SearchEntry {path:string;title:string;description:string;category:string;}
const dialog=document.querySelector<HTMLDialogElement>('.search-dialog');
const input=dialog?.querySelector<HTMLInputElement>('input');
let opener:HTMLElement|null=null;
let indexPromise:Promise<SearchEntry[]>|undefined;
let searchVersion=0;
async function search(){
  if(!dialog||!input)return;
  const version=++searchVersion;
  const list=dialog.querySelector('.search-results')!;
  const count=dialog.querySelector('.search-count')!;
  const term=input.value.trim().toLocaleLowerCase('he');
  list.replaceChildren();
  if(term.length<2){count.textContent='הקלידו לפחות שתי אותיות לחיפוש בכל האתר';return;}
  try{
    indexPromise??=fetch('/search-index.json').then(r=>{if(!r.ok)throw Error('search');return r.json();});
    const index=await indexPromise;
    // Ignore older keystrokes that were waiting for the same index download.
    if(version!==searchVersion)return;
    const results=index.filter(p=>(p.title+' '+p.description+' '+p.category).toLocaleLowerCase('he').includes(term));
    count.textContent=results.length===1?'תוצאה אחת':`${results.length} תוצאות`;
    const fragment=document.createDocumentFragment();
    results.slice(0,40).forEach(p=>{
      const li=document.createElement('li');
      const a=document.createElement('a');a.href=p.path;
      const title=document.createElement('strong');title.textContent=p.title;
      const sub=document.createElement('span');sub.textContent=p.description?.slice(0,130)||p.category;
      a.append(title,sub);li.append(a);fragment.append(li);
    });
    list.replaceChildren(fragment);
  }catch{
    indexPromise=undefined;
    if(version===searchVersion)count.textContent='החיפוש אינו זמין כרגע. אפשר למצוא מוצרים ומאמרים דרך התפריט.';
  }
}
document.querySelectorAll<HTMLElement>('[data-open-search]').forEach(button=>button.addEventListener('click',()=>{opener=button;dialog?.showModal();input?.focus();search();}));
dialog?.querySelector('.dialog-close')?.addEventListener('click',()=>dialog.close());dialog?.addEventListener('click',event=>{if(event.target===dialog){const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();}});dialog?.addEventListener('close',()=>opener?.focus());input?.addEventListener('input',search);
// Product photography: keyboard-accessible thumbnails and native zoom dialog.
document.querySelectorAll<HTMLElement>('[data-gallery]').forEach(gallery=>{
 const main=gallery.querySelector<HTMLImageElement>('[data-gallery-main]');
 const dialog=document.querySelector<HTMLDialogElement>('.image-dialog');
 gallery.querySelectorAll<HTMLButtonElement>('[data-gallery-thumb]').forEach(button=>button.addEventListener('click',()=>{
  const src=button.dataset.galleryThumb;if(!src||!main)return;
  main.src=src;gallery.querySelectorAll('[data-gallery-thumb]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const image=dialog?.querySelector('img');if(image)image.src=src;
  const label=gallery.querySelector('.gallery-label>span:last-child');if(label)label.textContent=String([...gallery.querySelectorAll('[data-gallery-thumb]')].indexOf(button)+1).padStart(2,'0')+' / '+String(gallery.querySelectorAll('[data-gallery-thumb]').length).padStart(2,'0');
 }));
 gallery.querySelector('[data-zoom]')?.addEventListener('click',()=>dialog?.showModal());
 dialog?.querySelector('.image-dialog-close')?.addEventListener('click',()=>dialog.close());
 dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
});
// Sticky header: a soft shadow once the page has scrolled.
const siteHeader=document.querySelector<HTMLElement>('[data-site-header]');
if(siteHeader){const mark=()=>siteHeader.toggleAttribute('data-scrolled',window.scrollY>4);mark();window.addEventListener('scroll',mark,{passive:true});}
// Product pages on phones: the floating buy bar shows only after the main buy button has scrolled out of view.
const floatingBuy=document.querySelector<HTMLElement>('[data-mobile-purchase]');
const mainBuy=document.querySelector('.product-opening .product-buy');
if(floatingBuy&&mainBuy)new IntersectionObserver(([entry])=>{floatingBuy.hidden=entry.isIntersecting||entry.boundingClientRect.top>0;}).observe(mainBuy);
