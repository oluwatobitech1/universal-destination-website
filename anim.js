/* ==========================================================================
   ANIMATION LAYER (runs after each page render, alongside motion.js)
   - Marquees: fills each track so the loop never shows a gap, sets speed
   - Page-hero headlines: split into words that rise in sequence
   - Two-column layouts: left side enters from the left, right from the right
   - Counters: whole-number statistics count up once when seen
   All of it is skipped under prefers-reduced-motion.
   ========================================================================== */
{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let io,cio,offio;

/* ---- Marquees -------------------------------------------------------- */
function marquees(){
  $$('#app .mq').forEach(m=>{
    const track=m.querySelector('.mq__track');
    const base=track.querySelector('.mq__grp:not([aria-hidden])');
    $$('.mq__grp[aria-hidden]',track).forEach(g=>g.remove());
    m.classList.remove('is-ready');
    if(reduce)return;
    const w=base.getBoundingClientRect().width;if(!w)return;
    /* enough copies to cover the screen plus one full group of travel */
    const copies=Math.ceil((innerWidth+w)/w);
    for(let i=0;i<copies;i++){const c=base.cloneNode(true);c.setAttribute('aria-hidden','true');$$('a',c).forEach(a=>a.tabIndex=-1);track.appendChild(c)}
    const speed=+m.dataset.speed||50;           /* pixels per second */
    m.style.setProperty('--mq-w',w+'px');
    m.style.setProperty('--mq-dur',(w/speed).toFixed(2)+'s');
    m.classList.add('is-ready');
  });
}

/* ---- Hero headline words -------------------------------------------- */
const HERO_H1='.phero h1,.ab-hero h1,.sv-hero h1,.ds-hero h1,.ct-hero h1,.jb-hero h1,.jd-hero h1,.lg-hero h1,.ap-hero h1';
function splitHeadlines(){
  if(reduce)return;
  $$('#app '+HERO_H1).forEach(h=>{
    if(h.classList.contains('wsplit'))return;
    let i=0;
    const walk=n=>{[...n.childNodes].forEach(c=>{
      if(c.nodeType===3){
        const parts=c.textContent.split(/(\s+)/);if(parts.length===1&&!parts[0].trim())return;
        const f=document.createDocumentFragment();
        parts.forEach(p=>{
          if(!p)return;
          if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}
          const o=document.createElement('span');o.className='w';
          const s=document.createElement('span');s.textContent=p;s.style.setProperty('--i',i++);
          o.appendChild(s);f.appendChild(o);
        });
        c.replaceWith(f);
      }else if(c.nodeType===1&&c.tagName!=='BR')walk(c);
    })};
    h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
    walk(h);
    $$('.w',h).forEach(w=>w.setAttribute('aria-hidden','true'));
    h.classList.add('wsplit');
  });
}

/* ---- Directional reveals for side-by-side layouts ------------------- */
function sides(){
  if(io)io.disconnect();
  if(reduce)return;
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});
  const vw=innerWidth;
  const secs=$$('#app > section, #app > div > section').slice(1); /* skip the page hero */
  const done=new Set();
  secs.forEach(sec=>{
    $$('div,ul,dl',sec).forEach(p=>{
      if(p.children.length!==2||p.closest('.mq,.rv-g,form,.ds-table,.jb-results,header,nav'))return;
      const [a,b]=p.children;
      if(done.has(a)||done.has(b)||a.closest('.rv-l,.rv-r'))return;
      const pr=p.getBoundingClientRect(),ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();
      if(pr.width<vw*.5||!ar.width||!br.width)return;
      const ok=x=>x.width>pr.width*.25&&x.width<pr.width*.75;
      if(!ok(ar)||!ok(br)||Math.abs(ar.top-br.top)>120||br.left<ar.right-4)return;
      [[a,'l'],[b,'r']].forEach(([el,side])=>{
        done.add(el);
        if(el.matches('.reveal-img')){el.classList.add('from-'+side);return}
        if(el.matches('.rv-c'))return;
        el.classList.add('rv-'+side);io.observe(el);
      });
    });
  });
  /* Single images: curtain opens from the side they sit on */
  $$('#app .reveal-img').forEach(el=>{
    if(el.matches('.from-l,.from-r'))return;
    const r=el.getBoundingClientRect(),c=(r.left+r.width/2)/vw;
    if(r.width<vw*.7){if(c<.45)el.classList.add('from-l');else if(c>.55)el.classList.add('from-r')}
  });
}

/* ---- Counters -------------------------------------------------------- */
const COUNT='.h-facts dt,.ds-stats dt,.ab-glance dt,.ab-glance b,.sv-facts dt,.jd-facts dt,[data-count]';
function counters(){
  if(cio)cio.disconnect();
  if(reduce)return;
  cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);run(e.target)}),{threshold:.6});
  $$('#app '+COUNT).forEach(el=>{
    if(el.children.length)return;
    const m=el.textContent.trim().match(/^(\D{0,2})(\d{1,4})(\D{0,3})$/);if(!m)return;
    const n=+m[2];if(n<2)return;                    /* nothing to count for 0 or 1 */
    el.dataset.cnt=JSON.stringify([m[1],n,m[3],m[2].length]);
    el.classList.add('count-up');
    el.textContent=m[1]+'0'.padStart(m[2].length,'0')+m[3];
    cio.observe(el);
  });
}
function run(el){
  const [pre,n,suf,len]=JSON.parse(el.dataset.cnt),t0=performance.now(),dur=1400+Math.min(n,100)*6;
  const tick=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(2,-10*p);
    el.textContent=pre+String(Math.round(n*(p===1?1:e))).padStart(len,'0')+suf;
    if(p<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
}

/* ---- Pause ambient loops off-screen ---------------------------------- */
function pauseLoops(){
  if(offio)offio.disconnect();
  offio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-off',!e.isIntersecting)),{rootMargin:'60px'});
  $$('#app .mq, #app .section.ground-navy, #app .section.ground-navy-2, #app .ct-card, #app .h-intro__stamp').forEach(el=>offio.observe(el));
}

function init(){marquees();splitHeadlines();counters();pauseLoops();requestAnimationFrame(sides)}
document.addEventListener('udc:rendered',init);
let rt,lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth===lastW)return;lastW=innerWidth;clearTimeout(rt);rt=setTimeout(marquees,200)},{passive:true});
if(document.readyState!=='loading'&&document.querySelector('#app')?.children.length)init();
}
