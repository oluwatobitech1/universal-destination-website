/* ==========================================================================
   STAGE 12 — MOTION LAYER
   Runs after each page render. Everything here is optional polish: if it is
   skipped (reduced motion, small screens, old browsers) the site still works.
   ========================================================================== */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointerWide=matchMedia('(pointer:fine) and (min-width:1024px)');

/* Groups whose children should enter one after another (max 12 children animated) */
const GROUPS=['.h-svc__list','.ab-values','.h-why__grid','.ab-steps','.ct-grid','.ab-cta__list','.h-passes','.sv-passes','.svc-grid','.ab-gal__grid','.jd-facts','.h-facts','.ds-stats','.sv-fv','.h-roles','.sv-route','.ap-hero__notes','.hc-sugg__row','.ab-glance','.sv-roles','.sv-docs','.ct-lines','.ct-topics','.sv-index','.sv-promise__cols','.jb-list-static','.facts-list'];
/* Layers that drift slightly with scroll (desktop pointers only) */
const PAR=[['.hc__pano',.1],['.hc__ph--l1',.12],['.hc__ph--r1',.12],['.hx__media',.18],['.h-cta__bg',.12],['.sv-hosp__bg',.12],['.ab-hero__main img',.06],['.jd-hero__art',.1],['.phero__art',.08],['.ab-hero__art',.08],['.sv-rec__img img',.06]];

let gio,offio,parEls=[],ticking=false;

function stagger(){
  if(gio)gio.disconnect();
  if(reduce)return;
  gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');gio.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  GROUPS.forEach(sel=>$$('#app '+sel).forEach(g=>{
    const kids=[...g.children].filter(k=>!k.matches('.steps__route'));
    if(!kids.length||kids.length>24)return;
    g.classList.remove('reveal');kids.forEach(k=>k.classList.remove('reveal'));
    g.classList.add('rv-g');
    kids.forEach((k,i)=>{k.classList.add('rv-c');k.style.setProperty('--d',Math.min(i,11)*.06+'s')});
    gio.observe(g);
  }));
}

function parallax(){
  parEls=[];
  $$('[data-par]').forEach(el=>{el.style.transform='';el.removeAttribute('data-par')});
  if(reduce||!finePointerWide.matches)return;
  PAR.forEach(([sel,sp])=>$$('#app '+sel).forEach(el=>{el.dataset.par=sp;parEls.push(el)}));
  update();
}

/* Scroll progress line on long pages */
const bar=$('#sprog');
function update(){
  ticking=false;
  const vh=innerHeight,max=document.documentElement.scrollHeight-vh;
  if(bar){const long=max>vh*1.6;bar.classList.toggle('is-on',long&&scrollY>40);if(long)bar.style.transform=`scaleX(${Math.min(1,scrollY/max)})`}
  for(const el of parEls){const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)continue;
    const off=(r.top+r.height/2-vh/2)*-parseFloat(el.dataset.par);el.style.transform=`translate3d(0,${off.toFixed(1)}px,0)`}
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
addEventListener('resize',()=>{parallax()},{passive:true});

/* Pause looping animations when their section is off-screen */
function pauseOffscreen(){
  if(offio)offio.disconnect();
  offio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-off',!e.isIntersecting)),{rootMargin:'80px'});
  $$('#app .hc, #app .hx, #app .ct-map, #app .ds-hero').forEach(el=>offio.observe(el));
}

document.addEventListener('udc:rendered',()=>{stagger();parallax();pauseOffscreen();update()});
}
