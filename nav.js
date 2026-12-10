/* ==========================================================================
   STAGE 3 — HEADER & NAVIGATION BEHAVIOUR
   · header states on scroll (transparent → solid, compact, hide on scroll down)
   · mega dropdowns: hover with intent delay, click/tap on chevron, keyboard, Escape
   · mobile menu: open/close, expandable sections, focus trap, scroll lock
   · active page highlighting (listens for the router's "udc:route" event)
   ========================================================================== */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const hdr=$('#header'),scrim=$('#scrim'),mnav=$('#mnav'),toggle=$('#toggle');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ARROW='<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 8h13M9 3l5 5-5 5"/></svg>';
const PLUS='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1v12M1 7h12"/></svg>';
const desktop=matchMedia('(min-width:1140px)');

/* ---------- Build menus from the site data ---------- */
document.addEventListener('udc:data',()=>{
 const {DEST,SERV,scene,flag}=window.UDC;
 const SHORT={'international-recruitment':'Matching candidates with employers abroad','visa-consulting':'The right visa route for your destination','freelance-visa':'Routes for self-employed professionals','direct-employment':'Apply directly for verified roles','hospitality-recruitment':'Hotel, restaurant and guest-service roles','cleaning-housekeeping':'Professional cleaning and housekeeping roles','document-preparation':'Paperwork checked and ready to submit','travel-assistance':'Support once your move is confirmed'};
 const short=s=>SHORT[s.s]||s.d;
 $('#dd-services').innerHTML=`<div class="container mega__in">
  <div class="mega__intro"><span class="eyebrow">Our services</span><h3>Support at <em>every stage.</em></h3><p>Recruitment, visas, documents and travel, coordinated by one team.</p><a class="link-arrow" href="#services">All services ${ARROW}</a></div>
  <ul class="msvc">${SERV.map((s,i)=>`<li><a href="#service-${s.s}"><span class="msvc__n">${String(i+1).padStart(2,'0')}</span><span><b>${s.n}</b><span>${short(s)}</span></span></a></li>`).join('')}</ul>
  <a class="mfeature" href="#contact"><svg class="bg" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#C9A24A" stroke-opacity=".35"><circle cx="230" cy="70" r="120"/><ellipse cx="230" cy="70" rx="50" ry="120"/><path d="M110 70h240"/></g><circle cx="230" cy="70" r="5" fill="#F2600F"/></svg><small>Not sure where to start?</small><b>Book a free conversation with our team.</b><span class="link-arrow">Talk to us ${ARROW}</span></a>
 </div>`;
 const gulf=DEST.filter(d=>d.r==='Gulf'),eur=DEST.filter(d=>d.r!=='Gulf');
 const item=d=>`<li><a href="#destination-${d.s}" data-d="${d.s}">${flag(d.s)}${d.n}</a></li>`;
 $('#dd-destinations').innerHTML=`<div class="container mega__in">
  <div class="mega__intro"><span class="eyebrow">Destinations</span><h3>Thirteen countries, <em>one guide.</em></h3><p>Verified opportunities, requirements and how to apply for each destination.</p><a class="link-arrow" href="#destinations">All destinations ${ARROW}</a></div>
  <div class="mprev" id="mprev"></div>
  <div class="mdst"><div class="mdst__col"><h4>Gulf</h4><ul>${gulf.map(item).join('')}</ul></div><div class="mdst__col mdst__col--wide"><h4>Europe &amp; Eurasia</h4><ul>${eur.map(item).join('')}</ul></div></div>
  <div class="mega__foot"><span>Destination list pending company confirmation.</span><a class="link" href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I am interested in a destination that is not listed on your website.')}" target="_blank" rel="noopener">Looking for another country? Ask us</a></div>
 </div>`;
 const prev=$('#mprev');
 const show=s=>{const d=DEST.find(x=>x.s===s)||DEST[0];prev.innerHTML=scene(d.k,d.t)+`<div class="mprev__cap"><small>${d.c} · ${d.xy}</small><b>${d.n}</b></div>`;$$('.mdst a').forEach(a=>a.classList.toggle('is-on',a.dataset.d===d.s))};
 const pick=e=>{const a=e.target.closest('[data-d]');if(a)show(a.dataset.d)};
 $('.mdst').addEventListener('mouseover',pick);$('.mdst').addEventListener('focusin',pick);show(DEST[0].s);
 $('#dd-services').classList.add('mega--svc');$('#dd-destinations').classList.add('mega--dst');

 /* Mobile list */
 const sub=(id,items,all,href)=>`<div class="mnav__sub" id="${id}"><div><ul>${items}<li><a class="all" href="${href}">${all} →</a></li></ul></div></div>`;
 const row=(key,label,href,n,subHtml)=>`<li data-key="${key}"><div class="mnav__row"><a href="${href}" data-nav="${key}"><small>${n}</small>${label}</a>${subHtml?`<button class="mnav__exp" type="button" aria-expanded="false" aria-controls="m-${key}" aria-label="Show ${label} links">${PLUS}</button>`:''}</div>${subHtml||''}</li>`;
 $('#mlist').innerHTML=[
  row('home','Home','#home','01'),row('about','About Us','#about','02'),
  row('services','Services','#services','03',sub('m-services',SERV.map(s=>`<li><a href="#service-${s.s}">${s.n}</a></li>`).join(''),'All services','#services')),
  row('destinations','Destinations','#destinations','04',sub('m-destinations',DEST.map(d=>`<li><a href="#destination-${d.s}">${flag(d.s)}${d.n}</a></li>`).join(''),'All destinations','#destinations')),
  row('careers','Jobs','#careers','05'),row('contact','Contact','#contact','06')].join('');
 $$('#mlist>li').forEach((li,i)=>li.style.transitionDelay=(0.18+i*0.06)+'s');
 bindDropdowns();
 if(current)markActive(current);
});

/* ---------- Header scroll states ---------- */
let lastY=scrollY,ticking=false;
function onScroll(){
 const y=scrollY,open=$('.has-dd.is-open');
 hdr.classList.toggle('is-top',y<40);
 hdr.classList.toggle('is-solid',y>=40||!!open);
 hdr.classList.toggle('is-compact',y>=40);
 const down=y>lastY+4,up=y<lastY-4;
 if(!open&&!reduce){if(down&&y>360)hdr.classList.add('is-hidden');else if(up||y<360)hdr.classList.remove('is-hidden')}
 lastY=y;ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true});

/* ---------- Mega dropdowns ---------- */
let openTimer,closeTimer,byHover=false;
function openDD(li){clearTimeout(closeTimer);$$('.has-dd.is-open').forEach(x=>{if(x!==li)closeDD(x,true)});li.classList.add('is-open');$('.dd-btn',li).setAttribute('aria-expanded','true');scrim.classList.add('is-on');hdr.classList.remove('is-hidden');onScroll()}
function closeDD(li,quick){li.classList.remove('is-open');$('.dd-btn',li).setAttribute('aria-expanded','false');if(!quick&&!$('.has-dd.is-open'))scrim.classList.remove('is-on');onScroll()}
const closeAll=()=>{$$('.has-dd.is-open').forEach(x=>closeDD(x,true));scrim.classList.remove('is-on');onScroll()};
function bindDropdowns(){
 $$('.has-dd').forEach(li=>{
  li.addEventListener('mouseenter',()=>{if(!desktop.matches)return;clearTimeout(closeTimer);openTimer=setTimeout(()=>{byHover=true;openDD(li)},$('.has-dd.is-open')?0:120)});
  li.addEventListener('mouseleave',()=>{clearTimeout(openTimer);closeTimer=setTimeout(()=>closeDD(li),220)});
  $('.dd-btn',li).addEventListener('click',()=>{byHover=false;return li.classList.contains('is-open')?closeDD(li):openDD(li)});
  li.addEventListener('keydown',e=>{
   if(e.key==='ArrowDown'&&e.target.matches('.nl,.dd-btn')){e.preventDefault();byHover=false;openDD(li);const f=$('.mega a',li);if(f)setTimeout(()=>f.focus(),50)}
   if(e.key==='Escape'&&li.classList.contains('is-open')){closeDD(li);$('.dd-btn',li).focus()}});
  li.addEventListener('focusout',e=>{if(!li.contains(e.relatedTarget))closeDD(li)});
  $('.mega',li).addEventListener('click',e=>{if(e.target.closest('a'))closeAll()});
 });
}
scrim.addEventListener('click',closeAll);
scrim.addEventListener('mouseenter',()=>{if(desktop.matches&&byHover)closeAll()});
desktop.addEventListener('change',()=>{closeAll();if(desktop.matches)setMenu(false)});

/* ---------- Mobile menu ---------- */
let lastFocus=null;
function setMenu(open){
 if(open===mnav.classList.contains('is-open'))return;
 if(open){lastFocus=document.activeElement;mnav.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>mnav.classList.add('is-open')));document.documentElement.style.overflow='hidden';setTimeout(()=>$('#mclose').focus(),reduce?0:350)}
 else{mnav.classList.remove('is-open');document.documentElement.style.overflow='';setTimeout(()=>{if(!mnav.classList.contains('is-open'))mnav.hidden=true},reduce?0:700);if(lastFocus&&lastFocus.focus)lastFocus.focus()}
 toggle.setAttribute('aria-expanded',open);toggle.classList.toggle('is-x',open);
}
toggle.addEventListener('click',()=>setMenu(true));
$('#mclose').addEventListener('click',()=>setMenu(false));
mnav.addEventListener('click',e=>{
 const ex=e.target.closest('.mnav__exp');
 if(ex){const s=$('#'+ex.getAttribute('aria-controls'));const o=ex.getAttribute('aria-expanded')!=='true';
  $$('.mnav__exp[aria-expanded="true"]',mnav).forEach(b=>{if(b!==ex){b.setAttribute('aria-expanded','false');$('#'+b.getAttribute('aria-controls')).classList.remove('is-open')}});
  ex.setAttribute('aria-expanded',o);s.classList.toggle('is-open',o);return}
 if(e.target.closest('a')&&!e.target.closest('a[target]'))setMenu(false);
});
mnav.addEventListener('keydown',e=>{
 if(e.key==='Escape')setMenu(false);
 if(e.key==='Tab'){const f=$$('a,button',mnav).filter(x=>x.offsetParent!==null&&!x.closest('.mnav__sub:not(.is-open)'));const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});

/* ---------- Active page ---------- */
let current='';
function markActive(key){current=key;$$('[data-nav]').forEach(a=>{if(a.dataset.nav===key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
document.addEventListener('udc:route',e=>{markActive(e.detail.key);closeAll();setMenu(false);hdr.classList.remove('is-hidden');lastY=scrollY;onScroll()});

/* ---------- Language ---------- */
const lang=$('#lang');
lang.addEventListener('click',e=>{e.stopPropagation();let p=$('.lang-pop');if(p){p.remove();return}const r=lang.getBoundingClientRect();
 document.body.insertAdjacentHTML('beforeend',`<div class="lang-pop" role="dialog" aria-label="Language" style="top:${r.bottom+10}px;right:${Math.max(12,innerWidth-r.right)}px"><b>English</b> is the current language.<p class="caption" style="margin-top:8px">More languages will be added once the company selects and approves translations.</p></div>`)});
document.addEventListener('click',e=>{const p=$('.lang-pop');if(p&&!e.target.closest('.lang-pop'))p.remove()});
addEventListener('keydown',e=>{if(e.key==='Escape'){const p=$('.lang-pop');if(p)p.remove();if($('.has-dd.is-open'))closeAll()}});

onScroll();
}
