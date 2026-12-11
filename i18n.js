/* ==========================================================================
   LANGUAGES
   The site is written in English. Other languages are stored as lists that
   line up with the English list in i18n/keys.js, one file per language, and
   loaded only when chosen. Text is swapped in place as pages render, so the
   page templates stay in one language. Legal pages stay in English.
   Numbers inside text are kept: "Showing 13 of 13" matches "Showing # of #".
   ========================================================================== */
{
const LANGS=[
  ['en','English','EN'],
  ['fr','Français','FR'],
  ['ha','Hausa','HA'],
  ['yo','Yorùbá','YO'],
  ['ig','Igbo','IG']
];
const STORE='udc-lang';
const SKIP='script,style,svg,textarea,[data-noi18n],.lg-body,.lg-toc ol';
const ASKIP='[data-noi18n],.lg-body,.lg-toc ol';
const ATTRS=['placeholder','aria-label','title'];
const store={get(){try{return localStorage.getItem(STORE)}catch(e){return null}},set(v){try{localStorage.setItem(STORE,v)}catch(e){}}};
window.UDC_I18N=window.UDC_I18N||{};
let cur=store.get()||'en';
if(!LANGS.some(l=>l[0]===cur)&&cur!=='xx')cur='en';
const ORIG=new WeakMap(),LAST=new WeakMap(),AORIG=new WeakMap();
let INDEX=null;
const NUM=/\d+(?:[.,:]\d+)*/g;
const norm=s=>s.replace(/\s+/g,' ').trim();
/* Country names inside longer phrases become "@", so "Explore Greece" and
   "Explore Malta" share one translation: "Explore @". */
let PLACES=null;
const places=()=>PLACES||(window.UDC&&window.UDC.DEST?(PLACES=window.UDC.DEST.map(d=>d.n).sort((a,b)=>b.length-a.length)):[]);
const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function split(s){
  const t=norm(s).replace(NUM,'#');const found=[];
  const P=places();if(!P.length||P.includes(t))return [t,found];
  const re=new RegExp('(?<![A-Za-zÀ-ÿ])(?:'+P.map(esc).join('|')+')(?![A-Za-zÀ-ÿ])','g');
  const k=t.replace(re,m=>{found.push(m);return '@'});
  return [k,found];
}
const keyOf=s=>split(s)[0];
window.__i18nMiss=new Set();

function index(){
  if(INDEX||!window.UDC_I18N.keys)return INDEX;
  INDEX=new Map();window.UDC_I18N.keys.forEach((k,i)=>INDEX.set(k,i));return INDEX;
}
/* Fill "#" with the original numbers, "@" with the translated country and
   "%" with the country plus the right "in" word for languages that need one */
function place(p){const ix=index(),list=window.UDC_I18N[cur]||[],pi=ix&&ix.get(p);return (pi!==undefined&&list[pi])||p}
function fill(tr,nums,pl){
  let n=0,q=0;const IN=window.UDC_I18N[cur+'_in']||{};
  return tr.replace(/#/g,()=>nums[n++]??'#').replace(/[@%]/g,ch=>{const p=pl[q++];if(!p)return ch;return ch==='%'?(IN[p]||place(p)):place(p)});
}
function lookup(src){
  if(cur==='en')return null;
  const ix=index();const k=keyOf(src);
  if(!k||!/[a-z]/i.test(k))return null;
  const list=window.UDC_I18N[cur];
  const i=ix?ix.get(k):undefined;
  const tr=(i!==undefined&&list)?list[i]:null;
  if(!tr){window.__i18nMiss.add(k);return null}
  const nums=norm(src).match(NUM)||[];let n=0;
  const pl=split(src)[1];let q=0;
  return fill(tr,nums,pl);
}
function doText(node){
  const p=node.parentElement;if(!p||p.closest(SKIP))return;
  let o=ORIG.get(node);
  if(o===undefined||(LAST.has(node)&&node.data!==LAST.get(node)&&node.data!==o)){o=node.data;ORIG.set(node,o)}
  if(!/[a-z]/i.test(o))return;
  const t=lookup(o);
  const v=t==null?o:o.match(/^\s*/)[0]+t+o.match(/\s*$/)[0];
  if(node.data!==v){node.data=v}
  LAST.set(node,v);
}
function doAttrs(el){
  if(el.closest(ASKIP))return;
  let rec=AORIG.get(el);if(!rec){rec={};AORIG.set(el,rec)}
  ATTRS.forEach(a=>{
    if(!el.hasAttribute(a))return;
    const now=el.getAttribute(a);
    if(rec[a]===undefined||(rec['_'+a]!==undefined&&now!==rec['_'+a]&&now!==rec[a]))rec[a]=now;
    const t=lookup(rec[a]);const v=t==null?rec[a]:t;
    if(now!==v)el.setAttribute(a,v);
    rec['_'+a]=v;
  });
}
/* Headings with a highlighted word are translated whole, so word order can change */
let HIX=null;
const hkey=s=>s.replace(/\s+/g,'');
function heads(){
  if(HIX||!window.UDC_I18N.heads)return HIX;
  HIX=new Map();window.UDC_I18N.heads.forEach((k,i)=>HIX.set(hkey(k),i));return HIX;
}
function headText(h){
  const c=h.cloneNode(true);
  c.querySelectorAll('em').forEach(e=>e.replaceWith('*'+e.textContent+'*'));
  c.querySelectorAll('br').forEach(e=>e.replaceWith(' '));
  return c.textContent.replace(/\s+/g,' ').trim();
}
const escH=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function doHead(h){
  if(cur==='en'||h.dataset.i18nH===cur||h.closest(SKIP)||h.classList.contains('wsplit'))return;
  const hx=heads(),list=window.UDC_I18N[cur+'_heads'];if(!hx||!list)return;
  const src=headText(h);const [k,pl]=split(src);const i=hx.get(hkey(k));
  if(i===undefined||!list[i]){window.__i18nMiss.add('H:'+k);return}
  const nums=norm(src).match(NUM)||[];
  const tr=fill(list[i],nums,pl);
  const parts=tr.split('*');
  const lines=h.querySelectorAll(':scope>.ln>span');
  if(lines.length===2&&parts.length>=3){
    lines[0].textContent=parts[0].trim();
    lines[1].innerHTML='<em>'+escH(parts[1])+'</em>'+escH(parts.slice(2).join(''));
  }else{
    h.innerHTML=parts.map((p,j)=>j%2?'<em>'+escH(p)+'</em>':escH(p)).join('');
  }
  h.dataset.i18nH=cur;
}
function walk(root){
  if(!root)return;
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1)return;
  if(cur!=='en'){
    if(root.matches('h1,h2,h3,.hc__title,.ab-mv__q')&&root.querySelector('em'))doHead(root);
    root.querySelectorAll('h1,h2,h3,.hc__title,.ab-mv__q').forEach(h=>{if(h.querySelector('em'))doHead(h)});
  }
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode()))doText(n);
  if(root.matches(ATTRS.map(a=>`[${a}]`).join(',')))doAttrs(root);
  root.querySelectorAll(ATTRS.map(a=>`[${a}]`).join(',')).forEach(doAttrs);
}
function legalNotice(){
  const body=document.querySelector('#app .lg-body');if(!body)return;
  const old=body.querySelector('.lg-lang');
  if(cur==='en'){if(old)old.remove();return}
  if(old)return;
  const d=document.createElement('div');d.className='notice lg-lang';d.removeAttribute('data-noi18n');
  body.prepend(d);
  d.textContent=lookup('This page is available in English only, so that the legal wording stays exact.')||'This page is available in English only, so that the legal wording stays exact.';
}
function applyAll(){walk(document.body);legalNotice();document.documentElement.lang=cur==='xx'?'en':cur;paint()}

/* Watch for content that appears later: filtered lists, form messages, menus */
let queue=new Set(),sched=false;
const mo=new MutationObserver(ms=>{
  for(const m of ms){
    if(m.type==='childList')m.addedNodes.forEach(n=>queue.add(n));
    else if(m.type==='characterData'){if(m.target.data!==LAST.get(m.target))queue.add(m.target)}
    else if(m.type==='attributes')queue.add(m.target);
  }
  if(!sched){sched=true;queueMicrotask(()=>{sched=false;const q=[...queue];queue.clear();q.forEach(n=>{if(n.isConnected)walk(n)})})}
});
function observe(){mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS})}

/* Load a language file once */
const loaded={en:Promise.resolve()};
function load(l){
  if(loaded[l])return loaded[l];
  const need=[];
  if(!window.UDC_I18N.keys)need.push('i18n/keys.js');
  if(l!=='xx'&&!window.UDC_I18N[l])need.push(`i18n/${l}.js`);
  loaded[l]=need.reduce((p,src)=>p.then(()=>new Promise(res=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=res;document.head.appendChild(s)})),Promise.resolve());
  return loaded[l];
}
function setLang(l,rerender=true){
  cur=l;store.set(l);
  load(l).then(()=>{
    applyAll();
    /* re-draw the current page so moving text and split headings rebuild in the new language */
    if(rerender)dispatchEvent(new HashChangeEvent('hashchange'));
  });
}

/* ---- Menus ------------------------------------------------------------- */
function paint(){
  const L=LANGS.find(x=>x[0]===cur)||LANGS[0];
  document.querySelectorAll('[data-lang-menu]').forEach(m=>{
    const c=m.querySelector('.lang__cur');if(c)c.textContent=L[2];
    const nm=m.querySelector('.lang__name');if(nm)nm.textContent=L[1];
    m.querySelectorAll('.lang__list button').forEach(b=>b.setAttribute('aria-selected',b.dataset.l===cur?'true':'false'));
  });
}
function buildMenus(){
  document.querySelectorAll('[data-lang-menu]').forEach(m=>{
    const btn=m.querySelector('.lang__btn'),list=m.querySelector('.lang__list');
    list.setAttribute('data-noi18n','');
    list.innerHTML=LANGS.map(([c,n,s])=>`<li><button type="button" role="option" data-l="${c}" lang="${c}"><span>${n}</span><small>${s}</small></button></li>`).join('');
    const close=()=>{list.hidden=true;btn.setAttribute('aria-expanded','false')};
    btn.addEventListener('click',e=>{e.stopPropagation();const open=list.hidden;document.querySelectorAll('.lang__list').forEach(x=>x.hidden=true);list.hidden=!open;btn.setAttribute('aria-expanded',String(open));if(open)(list.querySelector('[aria-selected="true"]')||list.querySelector('button')).focus()});
    list.addEventListener('click',e=>{const b=e.target.closest('button[data-l]');if(!b)return;close();btn.focus();if(b.dataset.l!==cur)setLang(b.dataset.l)});
    list.addEventListener('keydown',e=>{const bs=[...list.querySelectorAll('button')],i=bs.indexOf(document.activeElement);
      if(e.key==='ArrowDown'){e.preventDefault();bs[(i+1)%bs.length].focus()}
      if(e.key==='ArrowUp'){e.preventDefault();bs[(i-1+bs.length)%bs.length].focus()}
      if(e.key==='Escape'){close();btn.focus()}});
  });
  document.addEventListener('click',e=>{if(!e.target.closest('[data-lang-menu]'))document.querySelectorAll('.lang__list').forEach(x=>{x.hidden=true;x.previousElementSibling?.setAttribute('aria-expanded','false')})});
  paint();
}

/* Translate each page as it renders, before the animation layer splits headings */
document.addEventListener('udc:rendered',()=>{if(cur!=='en')walk(document.getElementById('app'));legalNotice()});

function boot(){
  buildMenus();observe();
  if(cur!=='en')load(cur).then(applyAll);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.UDC_LANG={set:setLang,get:()=>cur,langs:LANGS};
}

/* Social links that are not live yet show a short note instead of a dead link */
document.addEventListener('click',e=>{
  const a=e.target.closest('.soc__a');if(!a||a.getAttribute('href')!=='#')return;
  e.preventDefault();
  document.querySelectorAll('.soc__tip').forEach(t=>t.remove());
  const r=a.getBoundingClientRect(),t=document.createElement('div');t.className='soc__tip';t.setAttribute('role','status');
  t.innerHTML='<b></b> · <span>Page link coming soon</span>';t.querySelector('b').textContent=a.getAttribute('aria-label');
  document.body.appendChild(t);
  const w=t.offsetWidth;t.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';t.style.top=(r.bottom+8+t.offsetHeight>innerHeight?r.top-t.offsetHeight-8:r.bottom+8)+'px';
  setTimeout(()=>t.remove(),2200);
});
