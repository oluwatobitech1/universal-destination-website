/* ==========================================================================
   ANIMATION LAYER (runs after each page render, alongside motion.js)
   Kept deliberately calm for a corporate site:
   - Counters: whole-number statistics count up once when seen
   - Looping map pulse pauses when off-screen
   All of it is skipped under prefers-reduced-motion.
   ========================================================================== */
{
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cio,offio;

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
  $$('#app .ct-map').forEach(el=>offio.observe(el));
}

function init(){counters();pauseLoops()}
document.addEventListener('udc:rendered',init);
if(document.readyState!=='loading'&&document.querySelector('#app')?.children.length)init();
}
