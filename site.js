/* Universal Destination Consulting — website pages, routing and interactions.
   Content below is preview content: every claim, listing and requirement
   must be confirmed by the company before launch. */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ARROW='<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 8h13M9 3l5 5-5 5"/></svg>';
const DIAG='<svg class="ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 13L13 3M5 3h8v8"/></svg>';

/* ---------- DATA ---------- */
const DEST=[
 {s:'dubai',c:'DXB',n:'Dubai / UAE',r:'Gulf',city:'Dubai',xy:'25.20° N, 55.27° E',k:'tower',t:'#F2600F',i:'A global business and tourism hub in the United Arab Emirates, home to one of the world\'s most international workforces.'},
 {s:'qatar',c:'DOH',n:'Qatar',r:'Gulf',city:'Doha',xy:'25.29° N, 51.53° E',k:'towers',t:'#F2600F',i:'A fast-growing Gulf economy with large hospitality, facilities and service sectors centred on Doha.'},
 {s:'kuwait',c:'KWI',n:'Kuwait',r:'Gulf',city:'Kuwait City',xy:'29.38° N, 47.98° E',k:'towers',t:'#C9A24A',i:'A Gulf state with a long tradition of international workers across services, hospitality and facilities.'},
 {s:'oman',c:'MCT',n:'Oman',r:'Gulf',city:'Muscat',xy:'23.59° N, 58.41° E',k:'dome',t:'#C9A24A',i:'A Gulf nation that balances heritage and growth, with an expanding tourism and service economy.'},
 {s:'malta',c:'MLA',n:'Malta',r:'Europe',city:'Valletta',xy:'35.90° N, 14.51° E',k:'fortress',t:'#F2600F',i:'An English-speaking European Union member in the Mediterranean, with a strong tourism and hospitality sector.'},
 {s:'luxembourg',c:'LUX',n:'Luxembourg',r:'Europe',city:'Luxembourg',xy:'49.61° N, 6.13° E',k:'fortress',t:'#C9A24A',i:'One of Europe\'s most international economies, at the heart of the European Union.'},
 {s:'finland',c:'HEL',n:'Finland',r:'Europe',city:'Helsinki',xy:'60.17° N, 24.94° E',k:'cathedral',t:'#C9A24A',i:'A Nordic European Union country known for its quality of life and well-organised labour market.'},
 {s:'greece',c:'ATH',n:'Greece',r:'Europe',city:'Athens',xy:'37.98° N, 23.73° E',k:'columns',t:'#F2600F',i:'A Mediterranean European Union country whose tourism season drives demand across hospitality.'},
 {s:'turkiye',c:'IST',n:'Türkiye',r:'Europe / Asia',city:'Istanbul',xy:'41.01° N, 28.98° E',k:'dome',t:'#F2600F',i:'A bridge between Europe and Asia, with a large tourism, hospitality and services economy.'},
 {s:'albania',c:'TIA',n:'Albania',r:'Europe',city:'Tirana',xy:'41.33° N, 19.82° E',k:'mountains',t:'#C9A24A',i:'A growing Adriatic and Ionian destination with an expanding tourism sector.'},
 {s:'bulgaria',c:'SOF',n:'Bulgaria',r:'Europe',city:'Sofia',xy:'42.70° N, 23.32° E',k:'cathedral',t:'#F2600F',i:'A European Union member in south-eastern Europe, with Black Sea resorts and growing cities.'},
 {s:'belarus',c:'MSQ',n:'Belarus',r:'Europe',city:'Minsk',xy:'53.90° N, 27.56° E',k:'cathedral',t:'#C9A24A',i:'An Eastern European country with established manufacturing and service industries.'},
 {s:'russia',c:'MOW',n:'Russia',r:'Europe / Asia',city:'Moscow',xy:'55.76° N, 37.62° E',k:'cathedral',t:'#F2600F',i:'The world\'s largest country, whose major cities offer opportunities across many sectors.'}
];
const SERV=[
 {s:'international-recruitment',n:'International Recruitment',d:'Matching qualified candidates with employers abroad, from first screening to offer.',who:'Skilled and semi-skilled workers ready to take up a role overseas.',inc:['Profile and CV review','Matching to verified openings','Employer interview preparation','Offer and contract guidance']},
 {s:'visa-consulting',n:'Visa and Immigration Consultancy',d:'Guidance on the right visa route, requirements and timelines for your destination.',who:'Anyone who needs clear advice on work or visit visa routes before applying.',inc:['Route assessment for your destination','Document checklist','Application review before submission','Interview and appointment guidance']},
 {s:'freelance-visa',n:'Freelance Visa Assistance',d:'Support for self-employed and freelance professionals relocating overseas.',who:'Freelancers and independent professionals looking for a lawful route to work abroad.',inc:['Eligibility review','Business and income documentation guidance','Application preparation','Next-step planning after approval']},
 {s:'direct-employment',n:'Direct Employment Opportunities',d:'Verified roles you can apply for directly through our application process.',who:'Candidates who want to apply for a specific, verified vacancy.',inc:['Access to verified listings','Requirement checks per role','Guided online application','Progress updates by phone or WhatsApp']},
 {s:'hospitality-recruitment',n:'Hospitality and Hotel Recruitment',d:'Placement support for hotel, restaurant and guest-service roles.',who:'Hotel, restaurant, housekeeping and front-of-house candidates.',inc:['Role matching across destinations','Experience and reference checks','Interview preparation','Travel and arrival guidance']},
 {s:'cleaning-housekeeping',n:'Cleaning and Housekeeping Opportunities',d:'Recruitment for professional cleaning and housekeeping positions.',who:'Experienced cleaners, housekeepers and facility staff.',inc:['Matching to verified roles','Document preparation','Pre-departure briefing','Ongoing contact during the process']},
 {s:'document-preparation',n:'Document Preparation Assistance',d:'Help organising, checking and preparing the documents each application needs.',who:'Applicants who want their paperwork right the first time.',inc:['Personalised document checklist','Format and completeness review','Translation and certification guidance','Secure document handling']},
 {s:'travel-assistance',n:'Travel Assistance',d:'Practical support with travel arrangements once your move is confirmed.',who:'Applicants with a confirmed opportunity preparing to travel.',inc:['Flight and itinerary guidance','Pre-departure checklist','Arrival information','Contact support while you travel']}
];
const TR_REQ=['Valid international passport','Passport photograph','Nationality: Nigeria, Ghana, Ethiopia or Ivory Coast','Relevant experience, as confirmed for the role'];
const GULF_REQ=['Passport data page','Passport photograph','Aged 18 to 50','Valid work experience, as required for the job','Clean criminal record','Medical fitness certificate'];
const EU_REQ=['Valid international passport','Passport photograph','Further requirements confirmed for each role'];
const TR_ABOUT=r=>`${r} roles in hotels and resorts in Türkiye. Two contract options are available, depending on hotel operations and availability.`;
const EU=(id,d,c)=>({id,t:'Work Opportunities',d,cat:'Work Programme',ty:'Work programme',contract:c,proc:'About 8 weeks',tag:c?`${c} contract`:'',about:`Work opportunities in ${DEST.find(x=>x.s===d).n}${c?` on a ${c.toLowerCase()} contract`:''}. Specific roles and employers are confirmed at consultation.`,resp:['Roles and duties confirmed at consultation'],req:EU_REQ,incl:['Jobs','Documents','Travel']});
const JOBS=[
 {id:'1',t:'Waiters / Waitresses',d:'turkiye',cat:'Hospitality',ty:'Hotel & resort contract',contract:'6 or 12 months',proc:'',tag:'6 or 12 months',about:TR_ABOUT('Food and beverage'),resp:['Serving guests in hotel restaurants, bars and dining areas','Working to the hotel\'s service and hygiene standards','Other food and beverage duties set by the employer'],req:TR_REQ},
 {id:'2',t:'Room Attendants / Maids',d:'turkiye',cat:'Housekeeping',ty:'Hotel & resort contract',contract:'6 or 12 months',proc:'',tag:'6 or 12 months',about:TR_ABOUT('Housekeeping'),resp:['Cleaning and preparing guest rooms','Keeping linen, amenities and supplies in order','Other housekeeping duties set by the employer'],req:TR_REQ},
 {id:'3',t:'Cleaners / Stewards (Dishwashers)',d:'turkiye',cat:'Hotel Utilities',ty:'Hotel & resort contract',contract:'6 or 12 months',proc:'',tag:'6 or 12 months',about:TR_ABOUT('Hotel utility'),resp:['Cleaning kitchens, public areas and back-of-house spaces','Washing and storing dishes and kitchen equipment','Other utility duties set by the employer'],req:TR_REQ},
 {id:'4',t:'Direct Employment Visa',d:'qatar',cat:'Direct Employment',ty:'Employment visa',contract:'',proc:'',tag:'Flight ticket included',about:'A direct employment visa route for work in Qatar, with the flight ticket included.',resp:['Role and employer confirmed during the process','Duties as set out in the employment offer'],req:GULF_REQ},
 {id:'5',t:'Direct Employment',d:'kuwait',cat:'Direct Employment',ty:'Employment visa',contract:'',proc:'',tag:'Flight ticket included',about:'A direct employment route for work in Kuwait, with the flight ticket included.',resp:['Role and employer confirmed during the process','Duties as set out in the employment offer'],req:['Passport data page','Passport photograph','Further requirements confirmed at consultation']},
 {id:'6',t:'Freelance Visa',d:'oman',cat:'Freelance Visa',ty:'Freelance visa',contract:'',proc:'',tag:'',about:'A freelance visa route for living and working in Oman.',resp:['Work arrangements explained at consultation'],req:GULF_REQ},
 {id:'7',t:'Freelance Visa',d:'qatar',cat:'Freelance Visa',ty:'Freelance visa',contract:'',proc:'',tag:'',about:'A freelance visa route for living and working in Qatar.',resp:['Work arrangements explained at consultation'],req:GULF_REQ},
 EU('8','luxembourg','1 year'),EU('9','finland','1 year'),EU('10','greece','1 year'),EU('11','malta','1 year'),EU('12','bulgaria','1 year'),EU('13','belarus','1 year'),EU('14','albania',''),
 {id:'15',t:'2-Year Freelance Visa',d:'dubai',cat:'Freelance Visa',ty:'Freelance visa',contract:'2-year visa',proc:'',tag:'Open to all nationalities',about:'A two-year freelance visa for Dubai, open to applicants of all nationalities. The package covers the documents, registrations and appointments listed below.',
  incl:['Emirates ID','NOC letter','Salary certificate','WPS registration','Bank account','Offer letter','Labour card','Entry permit','Medical test','Fingerprinting'],inclT:'Package includes',
  resp:['Personalised application guidance','Document preparation','Updates on regulatory requirements'],respT:'How we support you',req:['Valid international passport','Passport photograph','Open to applicants of all nationalities','Further requirements confirmed at consultation']},
 {id:'16',t:'Cleaning Jobs · Resident / Sponsor Visa',d:'kuwait',cat:'Cleaning',ty:'Resident / sponsor visa',contract:'',proc:'',tag:'Male & female applicants',about:'Cleaning roles in Kuwait on a resident / sponsor visa. Male and female applicants of all nationalities can apply.',
  resp:['Home cleaning','Office cleaning','Deep cleaning','Move-out cleaning','Carpet and sofa cleaning','Floor treatment'],respT:'Types of cleaning work',req:['Valid international passport','Passport photograph','Open to male and female applicants of all nationalities','Further requirements confirmed at consultation']},
 {id:'17',t:'2-Year Resident Visa with Employment',d:'russia',cat:'Direct Employment',ty:'Resident visa',contract:'2-year visa',proc:'',tag:'Salary up to US$3,000',salary:'Up to US$3,000 (as stated)',about:'A two-year resident visa route with employment in Russia. Company materials state salaries of up to US$3,000 and free accommodation. The role, salary and conditions are confirmed for each applicant.',
  incl:['Salary package of up to US$3,000','Free accommodation','Visa processing support'],inclT:'Benefits stated by the company',resp:['Role and employer confirmed during the process','Duties as set out in the employment offer'],req:['Valid international passport','Passport photograph','Further requirements confirmed at consultation']}
];
JOBS.forEach(j=>{j.dur=j.contract||'Confirmed with offer'});
const FACTS={luxembourg:['1 year','About 8 weeks'],finland:['1 year','About 8 weeks'],greece:['1 year','About 8 weeks'],malta:['1 year','About 8 weeks'],bulgaria:['1 year','About 8 weeks'],belarus:['1 year','About 8 weeks'],albania:['',  'About 8 weeks'],turkiye:['6 or 12 months',''],dubai:['2-year visa',''],russia:['2-year visa','']};
const PHOTO={qatar:'img/doha.jpg',finland:'img/d-finland.jpg',turkiye:'img/istanbul.jpg',luxembourg:'img/d-luxembourg.jpg',albania:'img/d-albania.jpg',greece:'img/d-greece.jpg',bulgaria:'img/d-bulgaria.jpg',belarus:'img/d-belarus.jpg',malta:'img/d-malta.jpg',dubai:'img/d-dubai.jpg',russia:'img/d-russia.jpg'};
DEST.forEach(d=>{const f=FACTS[d.s]||['',''];d.contract=f[0];d.proc=f[1];d.photo=PHOTO[d.s]||''});
const FAQ=[
 ['Do I need to create an account to apply?','No. You complete one online application form, upload your documents and receive a unique reference number. Use that reference when you contact our team.'],
 ['Which countries do you work with?','We currently consult on 13 destinations: Dubai / UAE, Qatar, Kuwait, Oman, Malta, Luxembourg, Finland, Greece, Türkiye, Albania, Bulgaria, Belarus and Russia. Each destination page lists its current verified opportunities.'],
 ['What documents will I need?','It depends on the destination and the opportunity. Commonly requested documents include your passport biodata page, a passport photograph and your CV. The exact list is shown before you apply.'],
 ['Can you guarantee me a job or a visa?','Final decisions rest with employers and immigration authorities. We prepare and guide your application carefully and keep you informed at every stage.'],
 ['How do I know my application was received?','After you submit, you see your application reference number on screen and receive a confirmation by email.'],
 ['Can I visit your office?','Yes. We are at Suite B0143/44, Kuje Ultra Modern Shopping Mall, Kuje, Abuja. Please call or send a WhatsApp message before visiting.'],
 ['How much do your services cost?','Fees depend on the service and destination and are explained clearly at your consultation, before you commit to anything. See Pricing & Packages for what each package includes.']
];
/* Country flags (simplified vector, 3:2) — used in place of airport codes in lists */
const FLAGS={
 dubai:'<rect width="30" height="20" fill="#00732F"/><rect y="6.67" width="30" height="6.67" fill="#fff"/><rect y="13.33" width="30" height="6.67" fill="#000"/><rect width="8" height="20" fill="#FF0000"/>',
 qatar:'<rect width="30" height="20" fill="#8A1538"/><path d="M0 0h8l3 1.11-3 1.11 3 1.11-3 1.11 3 1.11-3 1.11 3 1.11-3 1.11 3 1.11-3 1.11 3 1.11-3 1.11 3 1.11-3 1.11 3 1.11-3 1.11 3 1.11-3 1.11L8 20H0z" fill="#fff"/>',
 kuwait:'<rect width="30" height="20" fill="#007A3D"/><rect y="6.67" width="30" height="6.67" fill="#fff"/><rect y="13.33" width="30" height="6.67" fill="#CE1126"/><path d="M0 0l7.5 6.67v6.66L0 20z" fill="#000"/>',
 oman:'<rect width="30" height="20" fill="#DB161B"/><rect x="8" width="22" height="6.67" fill="#fff"/><rect x="8" y="13.33" width="22" height="6.67" fill="#008000"/><path d="M2.4 2.2l3.2 3.2M5.6 2.2L2.4 5.4M4 1.6v4.8" stroke="#fff" stroke-width=".8"/>',
 malta:'<rect width="30" height="20" fill="#CF142B"/><rect width="15" height="20" fill="#fff"/><path d="M3 2.2h2v1.6h1.6v2H5v1.6H3V5.8H1.4v-2H3z" fill="#9EA3A8" stroke="#CF142B" stroke-width=".3"/>',
 luxembourg:'<rect width="30" height="20" fill="#00A1DE"/><rect width="30" height="13.33" fill="#fff"/><rect width="30" height="6.67" fill="#ED2939"/>',
 finland:'<rect width="30" height="20" fill="#fff"/><rect x="8" width="5" height="20" fill="#002F6C"/><rect y="7.5" width="30" height="5" fill="#002F6C"/>',
 greece:'<rect width="30" height="20" fill="#0D5EAF"/><path d="M0 3.33h30M0 7.78h30M0 12.22h30M0 16.67h30" stroke="#fff" stroke-width="2.22"/><rect width="11.11" height="11.11" fill="#0D5EAF"/><path d="M5.55 0v11.11M0 5.55h11.11" stroke="#fff" stroke-width="2.22"/>',
 turkiye:'<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.25" cy="10" r="4" fill="#E30A17"/><path d="M16.2 10l3.6-1.17-2.23 3.06v-3.78l2.23 3.06z" fill="#fff"/>',
 albania:'<rect width="30" height="20" fill="#E41E20"/><path d="M15 4.2l1.6 1.4 2.4-1.1-.6 2.3 2.2.6-2.1 1.3 1.2 2-2.3-.3-.8 2.3-1.6-1.6-1.6 1.6-.8-2.3-2.3.3 1.2-2-2.1-1.3 2.2-.6-.6-2.3 2.4 1.1z" fill="#000"/><path d="M14.2 13l.8 3 .8-3z" fill="#000"/>',
 bulgaria:'<rect width="30" height="20" fill="#D62612"/><rect width="30" height="13.33" fill="#00966E"/><rect width="30" height="6.67" fill="#fff"/>',
 belarus:'<rect width="30" height="20" fill="#C8313E"/><rect y="13.33" width="30" height="6.67" fill="#4AA657"/><rect width="4" height="20" fill="#fff"/><path d="M2 1l1.2 1.5L2 4 .8 2.5zM2 6l1.2 1.5L2 9 .8 7.5zM2 11l1.2 1.5L2 14 .8 12.5zM2 16l1.2 1.5L2 19 .8 17.5z" fill="#C8313E"/>',
 russia:'<rect width="30" height="20" fill="#D52B1E"/><rect width="30" height="13.33" fill="#0039A6"/><rect width="30" height="6.67" fill="#fff"/>'
};
const flag=(s,cls='flag')=>FLAGS[s]?`<svg class="${cls}" viewBox="0 0 30 20" preserveAspectRatio="none" role="img" aria-label="Flag of ${(DEST.find(d=>d.s===s)||{}).n||s}">${FLAGS[s]}</svg>`:'';

/* Set to 'hero.jpg' once the company supplies a hero photograph (min 2400×1500). */
const HERO_PHOTO='';
const dest=s=>DEST.find(d=>d.s===s), serv=s=>SERV.find(x=>x.s===s), job=id=>JOBS.find(j=>j.id===id);

/* ---------- ILLUSTRATED SCENES (stand-ins for photography) ---------- */
const L={
 tower:'<rect x="120" y="190" width="34" height="110"/><rect x="246" y="170" width="40" height="130"/><path d="M186 300V170l6-5V95l5-5V45l3-32 3 32v45l5 5v70l6 5v130z"/><rect x="300" y="220" width="30" height="80"/><rect x="80" y="230" width="30" height="70"/>',
 towers:'<path d="M150 300V200q14-28 28 0v100z"/><path d="M230 300V120l4-4 4 4v180z"/><circle cx="234" cy="150" r="20"/><circle cx="234" cy="200" r="14"/><path d="M268 300V170l3-3 3 3v130z"/><circle cx="271" cy="200" r="10"/><rect x="90" y="230" width="40" height="70"/><rect x="300" y="210" width="34" height="90"/>',
 dome:'<path d="M130 300v-70h140v70z"/><path d="M146 230a54 54 0 0 1 108 0z"/><rect x="197" y="162" width="6" height="16"/><path d="M110 300V150l5-24 5 24v150zM280 300V150l5-24 5 24v150z"/><path d="M60 300v-40h50v40zM290 300v-46h60v46z"/>',
 columns:'<path d="M40 300q160-70 320 0z"/><path d="M120 262v-12h160v12zM114 250v-8h172v8z"/><path d="M130 242v-70h10v70zM155 242v-70h10v70zM180 242v-70h10v70zM210 242v-70h10v70zM235 242v-70h10v70zM260 242v-70h10v70z"/><path d="M122 172v-8h156v8z"/><path d="M118 164l82-32 82 32z"/>',
 fortress:'<path d="M50 300l18-60h264l18 60z"/><path d="M90 240v-40h60v40zM250 240v-56h50v56z"/><path d="M170 240v-40a30 30 0 0 1 60 0v40z"/><rect x="196" y="140" width="8" height="24"/><path d="M110 200v-20h8v20zM270 184v-24h8v24z"/>',
 cathedral:'<path d="M110 300v-60h180v60z"/><path d="M150 240v-50h100v50z"/><path d="M164 190a36 36 0 0 1 72 0z"/><rect x="197" y="138" width="6" height="18"/><path d="M118 240v-22a14 14 0 0 1 28 0v22zM254 240v-22a14 14 0 0 1 28 0v22z"/><path d="M96 300v-16h208v16z"/>',
 mountains:'<path d="M0 300l90-120 60 70 70-110 90 110 50-50 40 100z" opacity=".6"/><path d="M0 300l70-60 60 40 80-70 80 70 60-40 50 60z"/><rect x="170" y="262" width="20" height="16"/><rect x="196" y="256" width="16" height="22"/><rect x="218" y="266" width="22" height="12"/>'
};
let sid=0;
const scene=(k,t,ar='xMidYMax slice')=>{const id='sg'+(sid++);return `<svg viewBox="0 0 400 400" preserveAspectRatio="${ar}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1D40"/><stop offset=".6" stop-color="#1F4FBF" stop-opacity=".55"/><stop offset="1" stop-color="${t}" stop-opacity=".75"/></linearGradient></defs><rect width="400" height="400" fill="#12295A"/><rect width="400" height="400" fill="url(#${id})"/><g fill="none" stroke="#C9A24A" stroke-opacity=".3"><ellipse cx="290" cy="290" rx="170" ry="170"/><ellipse cx="290" cy="290" rx="70" ry="170"/></g><circle cx="290" cy="250" r="34" fill="${t}"/><g fill="#0A1D40" transform="translate(0 40)">${L[k]}</g><rect y="340" width="400" height="60" fill="#0A1D40"/></svg>`};
const media=(d,cls='ar-4x5',cap=true)=>`<figure class="media media--zoom media--scrim ${cls}">${scene(d.k,d.t)}${cap?`<figcaption class="media__cap"><span class="media__tag">${d.c} · ${d.xy}</span></figcaption>`:''}</figure>`;

/* ---------- SHARED PIECES ---------- */
const crumbs=a=>`<ol class="breadcrumb">${a.map((c,i)=>i<a.length-1?`<li><a href="#${c[1]}">${c[0]}</a></li>`:`<li aria-current="page">${c[0]}</li>`).join('')}</ol>`;
const phero=(o)=>`<section class="phero"><div class="phero__art${o.photo?' is-photo':''}">${o.photo?`<img src="${o.photo}" alt="">`:scene(o.k||'tower',o.t||'#F2600F','xMaxYMax slice')}</div><div class="container">${crumbs(o.cr)}<span class="eyebrow">${o.eb}</span><h1>${o.h}</h1>${o.p?`<p class="lead">${o.p}</p>`:''}${o.x||''}</div></section>`;
const secHead=(eb,h,p)=>`<div class="sec-head reveal"><div><span class="eyebrow">${eb}</span><h2>${h}</h2></div>${p?`<p>${p}</p>`:''}</div>`;
const depRow=(d,i)=>`<li><a class="dep-row" href="#destination-${d.s}" data-i="${i}">${flag(d.s)}<span class="dep-row__name">${d.n}</span><span class="dep-row__meta">${d.r} <i>${d.c}</i></span>${ARROW}</a></li>`;
const svcRow=(s,i)=>`<a class="svc-row" href="#service-${s.s}"><span class="svc-row__n">${String(i+1).padStart(2,'0')}</span><span><h3>${s.n}</h3><p>${s.d}</p></span>${DIAG}</a>`;
const pass=j=>{const d=dest(j.d);return `<article class="pass lift"><div class="pass__main"><div class="pass__code">${d.c}<small>${d.n}</small></div><div><h3>${j.t}</h3><div class="meta">${[...new Set([j.cat,j.ty].map(x=>x.toLowerCase()))].map(x=>`<span>${x[0].toUpperCase()+x.slice(1)}</span>`).join('')}${j.tag&&j.tag.toLowerCase()!==j.cat.toLowerCase()?`<span class="badge badge--verified">${j.tag}</span>`:''}</div></div></div><div class="pass__stub"><a class="link" href="#job-${j.id}">View details</a><a class="btn btn--primary btn--sm" href="#apply-job-${j.id}">Apply Now</a></div></article>`};
const sampleNote=t=>`<p class="sample-note">${t}</p>`;
const steps4=`<ol class="steps reveal-steps" style="--progress:0"><div class="steps__route" aria-hidden="true"></div>
 <li class="step"><span class="step__dot">01</span><h3>Choose your path</h3><p>Select a destination and the service or job opportunity that fits you.</p></li>
 <li class="step"><span class="step__dot">02</span><h3>Review requirements</h3><p>See exactly what is needed for that opportunity before you begin.</p></li>
 <li class="step"><span class="step__dot">03</span><h3>Apply online</h3><p>Complete the guided form and upload your documents securely. No account needed.</p></li>
 <li class="step"><span class="step__dot">04</span><h3>Get your reference</h3><p>Receive a unique reference number, an email confirmation and clear next steps.</p></li></ol>`;
const faqList=(items)=>`<div class="accordion">${items.map((f,i)=>`<details${i===0?' open':''}><summary>${f[0]}</summary><div>${f[1]}</div></details>`).join('')}</div>`;
const cta=(h='Your global journey <em>starts here.</em>')=>`<section class="cta-band section"><svg class="bg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#C9A24A" stroke-opacity=".2"><ellipse cx="600" cy="300" rx="420" ry="420"/><ellipse cx="600" cy="300" rx="260" ry="420"/><ellipse cx="600" cy="300" rx="90" ry="420"/><path d="M180 300h840M230 140q370-60 740 0M230 460q370 60 740 0"/></g></svg><div class="container reveal"><span class="eyebrow" style="color:var(--gold-500)">Start today</span><h2>${h}</h2><div class="cluster" style="justify-content:center"><a class="btn btn--primary btn--lg" href="#apply">Apply Now ${ARROW}</a><a class="btn btn--outline-light btn--lg" href="#contact">Contact Us</a></div></div></section>`;

/* ---------- PAGES ---------- */

/* Marquee band: infinite horizontal movement. JS (anim.js) fills the track so it never shows a gap. */
const MQ_STAR='<svg class="mq__star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>';
const mq=(items,{dir='l',v='text',speed=50,label=''}={})=>`<div class="mq mq--${v}" data-dir="${dir}" data-speed="${speed}"${label?` aria-label="${label}"`:''}><div class="mq__track"><div class="mq__grp">${items.map(x=>`<span class="mq__i">${x}</span>`).join('')}</div></div></div>`;
const mqDest=(dir='l')=>mq(DEST.map(d=>`<a href="#destination-${d.s}" tabindex="-1">${flag(d.s)}<b>${d.n}</b><i>${d.c}</i></a>`),{dir,v:'dest',speed:40,label:'Destinations we work with'});
const mqText=(words,dir='l')=>mq(words.map((w,i)=>`<em class="${i%2?'is-o':''}">${w}</em>${MQ_STAR}`),{dir,v:'text',speed:70});
const P={};

P.home=()=>`
<section class="hc" id="hero" aria-label="Introduction">
 <div class="hc__bg" aria-hidden="true">
  <svg class="hc__globe" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice">
   <defs><radialGradient id="hcglow" cx="720" cy="980" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F2600F" stop-opacity=".45"/><stop offset=".5" stop-color="#1F4FBF" stop-opacity=".25"/><stop offset="1" stop-color="#0A1D40" stop-opacity="0"/></radialGradient></defs>
   <rect width="1440" height="900" fill="url(#hcglow)"/>
   <g fill="none" stroke="#C9A24A" stroke-opacity=".28"><ellipse cx="720" cy="1180" rx="900" ry="520"/><ellipse cx="720" cy="1180" rx="560" ry="520"/><ellipse cx="720" cy="1180" rx="220" ry="520"/><path d="M-180 760 Q720 600 1620 760M-120 880 Q720 760 1560 880"/></g>
  </svg>
  <figure class="hc__ph hc__ph--l1"><img src="img/d-greece.jpg" alt=""></figure>
  <figure class="hc__ph hc__ph--l2"><img src="img/istanbul.jpg" alt=""></figure>
  <figure class="hc__ph hc__ph--r1"><img src="img/d-dubai.jpg" alt=""></figure>
  <figure class="hc__ph hc__ph--r2"><img src="img/d-russia.jpg" alt=""></figure>
  <div class="hc__pano"><img src="img/dubai-wide.jpg" alt=""></div>
  <svg class="hc__plane hc__plane--a" viewBox="0 0 64 24"><path d="M2 14l22-2 10-10h6l-6 10 18-1 6-5h4l-3 7 3 7h-4l-6-5-18-1 6 10h-6l-10-10-22-2z" fill="#fff" fill-opacity=".85"/></svg>
  <svg class="hc__plane hc__plane--b" viewBox="0 0 64 24"><path d="M2 14l22-2 10-10h6l-6 10 18-1 6-5h4l-3 7 3 7h-4l-6-5-18-1 6 10h-6l-10-10-22-2z" fill="#fff" fill-opacity=".7"/></svg>
 </div>
 <div class="container hc__in">
  <p class="hc__pill"><span></span>International employment · Visa consulting</p>
  <h1 class="hc__title"><span class="ln"><span>Your gateway to</span></span><span class="ln"><span><em>global opportunities.</em></span></span></h1>
  <p class="hc__lead">From international employment opportunities to visa and destination consulting, we help you take confident steps towards your global ambitions.</p>
  <div class="hc__ctas"><a class="btn btn--primary btn--lg" href="#apply">Apply Now ${ARROW}</a><a class="btn btn--outline-light btn--lg" href="#careers">Explore Opportunities ${ARROW}</a></div>
 </div>
 <div class="container hc__finder-wrap">
  <div class="hc-finder" id="finder">
   <div class="hc-tabs" role="tablist" aria-label="What are you looking for?">${[['jobs','Jobs','<path d="M4 8h16v11H4zM9 8V5h6v3"/>'],['visas','Visas','<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h3"/>'],['destinations','Destinations','<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'],['services','Services','<path d="M4 12l5 5L20 6"/>']].map((t,i)=>`<button type="button" role="tab" class="hc-tab" data-t="${t[0]}" aria-selected="${i===0}"><svg viewBox="0 0 24 24" aria-hidden="true">${t[2]}</svg>${t[1]}</button>`).join('')}</div>
   <form class="hc-fields" id="finderForm" novalidate></form>
   <div class="hc-sugg"><div class="hc-sugg__head"><span>Popular programmes</span><a href="#careers">See all opportunities ${ARROW}</a></div>
    <div class="hc-sugg__row">${[['15','img/d-dubai.jpg'],['1','img/resort.jpg'],['11','img/d-malta.jpg'],['17','img/d-russia.jpg']].map(([id,img])=>{const j=job(id),d=dest(j.d);return `<a class="hc-card" href="#job-${j.id}"><img src="${img}" alt="" loading="lazy"><span><b>${d.n}</b><small>${j.d==='turkiye'?'Hotel & resort roles':j.t}</small><em>${j.tag||j.contract}</em></span>${ARROW}</a>`}).join('')}</div>
   </div>
  </div>
 </div>
</section>
<div class="hc-trust"><div class="container hc-trust__in">${[['<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>','Listed opportunities','From company materials'],['<path d="M4 5h16v11H8l-4 4z"/>','WhatsApp support','Talk to a real consultant'],['<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>','Office in Abuja','Kuje Ultra Modern Shopping Mall'],['<path d="M6 3h12v18H6zM9 8h6M9 12h6"/>','No account needed','Apply online in six steps']].map(t=>`<div><svg viewBox="0 0 24 24" aria-hidden="true">${t[0]}</svg><p><b>${t[1]}</b><small>${t[2]}</small></p></div>`).join('')}</div></div>

<!-- 1 · INTRODUCTION -->
${mqDest()}
<section class="section h-intro"><div class="container h-intro__grid">
 <div class="h-intro__copy reveal">
  <span class="eyebrow">Who we are</span>
  <h2>Global ambitions, handled with <em>care and clarity.</em></h2>
  <p class="lead">Universal Destination Consulting is an international consultancy based in Abuja, connecting people with overseas employment, international recruitment, visa consulting and travel support.</p>
  <dl class="h-facts"><div><dt>13</dt><dd>Destinations across Europe and the Gulf</dd></div><div><dt>8</dt><dd>Specialist services under one team</dd></div><div><dt>1</dt><dd>Office you can visit in Kuje, Abuja</dd></div></dl>
  <a class="link-arrow" href="#about">More about us ${ARROW}</a>
 </div>
 <div class="h-intro__art">
  <figure class="ph ph--a reveal-img"><img src="img/istanbul.jpg" alt="Istanbul skyline at dusk with the Hagia Sophia across the water" loading="lazy"><figcaption>IST · Istanbul</figcaption></figure>
  <figure class="ph ph--b reveal-img"><img src="img/doha.jpg" alt="Doha skyline and waterfront" loading="lazy"><figcaption>DOH · Doha</figcaption></figure>
  <div class="h-intro__stamp reveal" aria-hidden="true"><span>Est.</span><b>Abuja</b><span>Nigeria</span></div>
 </div>
</div></section>

<!-- 2 · CORE SERVICES -->
<section class="section ground-white h-svc"><div class="container">
 ${secHead('Our core services','Expert support at <em>every stage</em> of the move.','One team, from first question to departure.')}
 <div class="h-svc__grid">
  <div class="h-svc__panel reveal" id="svcpanel" aria-live="polite"></div>
  <ol class="h-svc__list reveal" id="svclist">${SERV.map((x,i)=>`<li><a href="#service-${x.s}" data-i="${i}"><span class="n">${String(i+1).padStart(2,'0')}</span><span class="t">${x.n}</span><span class="d">${x.d}</span>${DIAG}</a></li>`).join('')}</ol>
 </div>
</div></section>

<!-- 3 · DESTINATIONS -->
<section class="section ground-navy"><div class="container">
 ${secHead('Explore international destinations','Where will your career <em>take off?</em>','Choose a country to see its opportunities and requirements.')}
 <div class="board"><div class="board__preview reveal" id="bprev"></div><div><ul class="board__list" id="blist">${DEST.map(depRow).join('')}</ul><div class="cluster" style="margin-top:28px;justify-content:space-between"><a class="link-arrow" href="#destinations">All destinations ${ARROW}</a>${sampleNote('Contract and processing times as stated in company materials.')}</div></div></div>
</div></section>

<!-- 4 · FEATURED OPPORTUNITIES -->
<section class="section h-opp"><div class="container">
 <div class="sec-head reveal"><div><span class="eyebrow">Featured job opportunities</span><h2>Current <em>openings.</em></h2></div><a class="btn btn--outline" href="#careers">View all opportunities</a></div>
 <article class="h-feature reveal">
  <figure class="h-feature__img reveal-img"><img src="img/resort.jpg" alt="Hotel resort with palm trees and a pool at sunset" loading="lazy"><figcaption><span class="code">IST</span> Hotel &amp; resort programme</figcaption></figure>
  <div class="h-feature__body">
   <div class="h-feature__intro"><span class="eyebrow">Türkiye · Hospitality</span>
   <h3>Hotel and resort roles in <em>Türkiye.</em></h3>
   <dl class="h-feature__facts"><div><dt>Contract</dt><dd>6 months or 12 months</dd></div><div><dt>Nationalities considered</dt><dd>Nigeria, Ghana, Ethiopia, Ivory Coast</dd></div></dl>
   <a class="btn btn--primary" href="#apply-turkiye">Apply for Türkiye ${ARROW}</a></div>
   <ul class="h-roles">${JOBS.filter(j=>j.d==='turkiye').map(j=>`<li><a href="#job-${j.id}"><span><b>${j.t}</b><small>${j.cat}</small></span>${ARROW}</a></li>`).join('')}</ul>
  </div>
 </article>
 <p class="g-sub reveal">Visa &amp; employment programmes</p>
 <div class="h-passes reveal">${JOBS.filter(j=>['Direct Employment','Freelance Visa'].includes(j.cat)).map(pass).join('')}</div>
 ${sampleNote('Fees are explained at consultation.')}
</div></section>

<!-- 5 · WHY CHOOSE US -->
<section class="section ground-navy-2 h-why"><div class="container">
 <div class="h-why__top reveal"><span class="eyebrow">Why choose us</span><h2>Trust is earned <em>one step</em> at a time.</h2></div>
 <ol class="h-why__grid reveal">
  <li><span>01</span><h3>A safe, legitimate process</h3><p>Clear steps, written requirements and a process you can follow from start to finish.</p></li>
  <li><span>02</span><h3>Expert guidance at every step</h3><p>Our consultants explain each destination, route and document before you commit.</p></li>
  <li><span>03</span><h3>Requirements up front</h3><p>You see exactly what each opportunity needs before you apply, so there are no surprises later.</p></li>
  <li><span>04</span><h3>Real people you can reach</h3><p>Call, message us on WhatsApp, or visit our team at our office in Abuja.</p></li>
 </ol>
 <div class="h-office reveal"><span class="h-office__pin" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg></span><p><small>Visit our office</small>Suite B0143/44, Kuje Ultra Modern Shopping Mall, Kuje, Abuja</p><a class="link-arrow" href="https://www.google.com/maps/search/?api=1&query=Kuje+Ultra+Modern+Shopping+Mall+Kuje+Abuja" target="_blank" rel="noopener">Get directions ${ARROW}</a></div>
</div></section>

<!-- 6 · PROCESS -->
<section class="section h-process"><div class="container">
 ${secHead('How our process works','Four steps from <em>enquiry to departure.</em>','No account needed. Edit anything before you submit.')}
 ${steps4}
 <div class="h-ready reveal">
  <div><span class="eyebrow">Before you start</span><h3>Have these <em>ready.</em></h3></div>
  <ul class="ticks"><li>Passport data page</li><li>Passport photograph</li><li>Your CV</li><li>Certificates, if relevant</li></ul>
  <div class="h-ready__cta"><a class="btn btn--primary" href="#apply">Start your application ${ARROW}</a><a class="link-arrow" href="#process">See the full process ${ARROW}</a></div>
 </div>
</div></section>

<!-- 7 · TESTIMONIALS -->
<section class="section ground-white h-tst"><div class="container container--narrow reveal">
 <span class="h-tst__mark" aria-hidden="true">“</span>
 <span class="eyebrow">Customer testimonials</span>
 <h2>In our clients' <em>own words.</em></h2>
 <p class="lead">Genuine client stories will appear here, shared with permission.</p>
 <a class="link-arrow" href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I travelled with Universal Destination Consulting and would like to share my experience.')}" target="_blank" rel="noopener">Travelled with us? Share your story ${ARROW}</a>
</div></section>

<!-- FAQ -->
<section class="section"><div class="container split split--5-7 split--top">
 <div class="reveal"><span class="eyebrow">FAQs</span><h2 style="margin:24px 0 20px">Questions, <em>answered.</em></h2><p class="text">Can't find what you need? <a class="link" href="#faqs">See all FAQs</a> or talk to our team on WhatsApp.</p></div>
 <div class="reveal">${faqList(FAQ.slice(0,5))}</div>
</div></section>

<!-- 8 · CALL TO ACTION -->
${mqText(['International Recruitment','Visa Consultancy','Freelance Visas','Hospitality Careers','Travel Assistance'],'r')}
<section class="h-cta">
 <img class="h-cta__bg" src="img/city.jpg" alt="" loading="lazy">
 <div class="container h-cta__in">
  <div class="reveal"><span class="eyebrow">Start today</span><h2>Your global journey <em>starts here.</em></h2><p class="lead">Tell us where you want to go. We'll show you the route, the requirements and the next step.</p>
   <div class="cluster" style="margin-top:32px"><a class="btn btn--primary btn--lg" href="#apply">Apply Now ${ARROW}</a><a class="btn btn--outline-light btn--lg" href="#contact">Contact Us</a></div></div>
  <div class="h-cta__card reveal"><small>Speak to a consultant</small>
   <a href="https://wa.me/2348132999350" target="_blank" rel="noopener"><span><svg class="ci ci--wa" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>WhatsApp</span><b>+234 813 299 9350</b></a>
   <a href="tel:+2349078899537"><span><svg class="ci ci--ph" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Call</span><b>+234 907 889 9537</b></a>
   <a href="tel:+2348130215476"><span><svg class="ci ci--ph" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Call</span><b>+234 813 021 5476</b></a>
  </div>
 </div>
</section>`;

P.about=()=>`
<!-- 1 · INTRODUCTION -->
<section class="ab-hero">
 <div class="container ab-hero__grid">
  <div class="ab-hero__copy">
   ${crumbs([['Home','home'],['About Us']])}
   <span class="eyebrow">About Universal Destination Consulting</span>
   <h1><span class="line-reveal"><span>Your global</span></span><span class="line-reveal"><span style="animation-delay:.12s">career <em>partner.</em></span></span></h1>
   <p class="lead">We help people pursue work and opportunity abroad, with clear information and honest guidance at every step.</p>
   <a class="ab-hero__down" href="#about" data-jump="ab-overview">Read our story <span aria-hidden="true">↓</span></a>
  </div>
  <div class="ab-hero__art">
   <figure class="ph ab-hero__main reveal-img"><img src="img/helsinki.jpg" alt="Helsinki Cathedral under a clear sky"><figcaption>HEL · Helsinki</figcaption></figure>
   <figure class="ph ab-hero__small reveal-img"><img src="img/doha.jpg" alt="Doha skyline and waterfront"><figcaption>DOH · Doha</figcaption></figure>
   <p class="ab-hero__coord" aria-hidden="true">9.08° N · 7.40° E<br><span>Abuja, Nigeria</span></p>
  </div>
 </div>
</section>

<!-- 2 · OVERVIEW -->
${mqText(DEST.map(d=>d.city||d.n))}
<section class="section" id="ab-overview"><div class="container ab-ov">
 <div class="ab-ov__text reveal">
  <span class="eyebrow">Company overview</span>
  <h2>From Abuja to <em>the world.</em></h2>
  <p class="ab-drop">Universal Destination Consulting is an international consultancy connecting people with global employment opportunities, visa consulting, international recruitment and travel-related services.</p>
  <p class="text">Moving abroad for work is one of the biggest decisions a person can make. Our role is to make it understandable: which destinations fit your experience, what each opportunity really requires, and how to apply correctly the first time.</p>
 </div>
 <aside class="ab-glance reveal">
  <p class="ab-glance__t">At a glance</p>
  <dl>
   <div><dt>Based in</dt><dd>Kuje, Abuja, Nigeria</dd></div>
   <div><dt>What we do</dt><dd>International employment, recruitment, visa consulting and travel support</dd></div>
   <div><dt>Destinations</dt><dd>13 across Europe and the Gulf</dd></div>
   <div><dt>Services</dt><dd>8 specialist services</dd></div>
   <div><dt>Contact</dt><dd>+234 813 299 9350 · WhatsApp</dd></div>
  </dl>
 </aside>
</div></section>

<!-- 3 & 4 · MISSION AND VISION -->
<section class="ab-mv">
 <div class="ab-mv__half ab-mv__half--light reveal">
  <span class="eyebrow">Our mission</span>
  <p class="ab-mv__q">To guide people towards <em>genuine</em> international employment and visa opportunities, with clear information, honest advice and careful support at every step.</p>
 </div>
 <div class="ab-mv__half ab-mv__half--dark reveal">
  <span class="eyebrow">Our vision</span>
  <p class="ab-mv__q">To be a <em>trusted name</em> for international careers, known for opportunities that are real, processes that are clear and applicants who feel supported from first question to arrival.</p>
 </div>
</section>
<div class="container"><p class="sample-note" style="margin:16px 0 0">Mission, vision and values are drafts written from the project brief, for company approval.</p></div>

<!-- 5 · VALUES -->
<section class="section"><div class="container">
 ${secHead('Our values','What guides <em>every decision.</em>')}
 <ol class="ab-values reveal">${[['Integrity','We describe opportunities as they are, and we never promise outcomes that rest with employers or governments.'],['Clarity','Requirements, documents and fees are explained in plain language before anyone commits.'],['Care','Every applicant is making a life-changing decision. We treat their time, money and documents with respect.'],['Diligence','We check details carefully, from the role itself to the paperwork that supports it.'],['Accessibility','A real office, real phone numbers and a team that answers on WhatsApp.']].map((v,i)=>`<li><span class="ab-values__n">${String(i+1).padStart(2,'0')}</span><h3>${v[0]}</h3><p>${v[1]}</p></li>`).join('')}</ol>
</div></section>

<!-- 6 · APPROACH -->
<section class="section ground-white"><div class="container ab-ap">
 <div class="ab-ap__media">
  <figure class="ph ab-ap__img reveal-img"><img src="img/resort.jpg" alt="Hotel resort with palm trees and a pool at sunset" loading="lazy"><figcaption>Hospitality · Türkiye</figcaption></figure>
 </div>
 <div class="ab-ap__body">
  <div class="reveal"><span class="eyebrow">Our approach</span><h2 style="margin:24px 0 20px">How we approach <em>international opportunities.</em></h2><p class="text">Good guidance comes before any application. This is the order we work in, for every applicant and every destination.</p></div>
  <ol class="ab-steps">${[['Listen first','We start with your experience, your goals and the kind of work you are prepared to do.'],['Match honestly','We recommend destinations and routes that genuinely fit, and say so when one does not.'],['Prepare thoroughly','We set out every requirement and help you prepare documents correctly the first time.'],['Stay in touch','From submission to travel, you can reach our team by phone, WhatsApp or in person.']].map((x,i)=>`<li class="reveal"><span>${String(i+1).padStart(2,'0')}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div></li>`).join('')}</ol>
 </div>
</div></section>

<!-- 7 · IMAGE SECTION -->
<section class="section ab-gal"><div class="container">
 ${secHead('Where our applicants go','Destinations across <em>Europe and the Gulf.</em>','A few of the cities and workplaces behind the opportunities we guide applicants towards.')}
 <div class="ab-gal__grid">
  <a class="ph ab-gal__a reveal-img" href="#destination-turkiye"><img src="img/istanbul.jpg" alt="Istanbul skyline at dusk" loading="lazy"><figcaption>IST · Türkiye</figcaption></a>
  <a class="ph ab-gal__b reveal-img" href="#destination-finland"><img src="img/helsinki.jpg" alt="Helsinki Cathedral" loading="lazy"><figcaption>HEL · Finland</figcaption></a>
  <a class="ph ab-gal__c reveal-img" href="#destination-qatar"><img src="img/doha.jpg" alt="Doha skyline" loading="lazy"><figcaption>DOH · Qatar</figcaption></a>
  <a class="ph ab-gal__d reveal-img" href="#careers"><img src="img/beach.jpg" alt="Palm-lined beach at sunset" loading="lazy"><figcaption>Hotel &amp; resort roles</figcaption></a>
 </div>
 ${sampleNote('Imagery taken from company promotional materials.')}
</div></section>

<!-- 8 · CTA -->
<section class="section ground-navy ab-cta"><div class="container ab-cta__grid">
 <div class="reveal"><span class="eyebrow">Explore our services</span><h2 style="margin:24px 0 20px">Find the right support <em>for your move.</em></h2><p class="text">Eight specialist services, from recruitment and visa consulting to documents and travel.</p>
  <div class="cluster" style="margin-top:32px"><a class="btn btn--primary btn--lg" href="#services">Explore our services ${ARROW}</a><a class="btn btn--outline-light btn--lg" href="#contact">Talk to our team</a></div></div>
 <ul class="ab-cta__list reveal">${SERV.map((x,i)=>`<li><a href="#service-${x.s}"><span>${String(i+1).padStart(2,'0')}</span>${x.n}${ARROW}</a></li>`).join('')}</ul>
</div></section>`;

P.destinations=()=>{const wa=d=>`https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I would like to enquire about opportunities in '+d.n+'.')}`;
const gulf=DEST.filter(d=>d.r==='Gulf').length;
const tile=d=>{const n=JOBS.filter(j=>j.d===d.s).length;const facts=[d.contract&&`<span><small>Contract</small>${d.contract}</span>`,d.proc&&`<span><small>Processing</small>${d.proc}</span>`,n&&`<span><small>Listed</small>${n} programme${n>1?'s':''}</span>`].filter(Boolean).slice(0,2).join('');
 return `<article class="ds-tile" id="ds-${d.s}" data-r="${d.r==='Gulf'?'Gulf':'Europe'}" data-name="${d.n.toLowerCase()} ${d.city.toLowerCase()} ${d.c.toLowerCase()}">
  <a class="ds-tile__media${d.photo?' is-photo':''}" href="#destination-${d.s}" aria-label="Explore ${d.n}">${d.photo?`<img src="${d.photo}" alt="${d.city}, ${d.n}" loading="lazy">`:scene(d.k,d.t)}<span class="ds-tile__code">${flag(d.s)}${d.c}</span><span class="ds-tile__region">${d.r}</span><span class="ds-tile__go">Explore ${d.n} ${ARROW}</span></a>
  <div class="ds-tile__body"><h2>${d.n}</h2><p class="ds-tile__xy">${d.city} · ${d.xy}</p><p class="ds-tile__intro">${d.i}</p>${facts?`<div class="ds-tile__facts">${facts}</div>`:''}
  <div class="ds-tile__actions"><a class="link-arrow" href="#destination-${d.s}">Explore more ${ARROW}</a><a class="ds-enq" href="${wa(d)}" target="_blank" rel="noopener">Enquire now</a></div></div>
 </article>`};
return `
<section class="ds-hero"><div class="container">
 ${crumbs([['Home','home'],['Destinations']])}
 <div class="ds-hero__grid">
  <div><span class="eyebrow">International destinations</span><h1><span class="line-reveal"><span>Thirteen destinations,</span></span><span class="line-reveal"><span style="animation-delay:.12s">one trusted <em>guide.</em></span></span></h1>
   <p class="lead">Choose a country to see its opportunities, requirements and how to apply.</p>
   <dl class="ds-stats"><div><dt>${DEST.length-gulf}</dt><dd>Europe &amp; Eurasia</dd></div><div><dt>${gulf}</dt><dd>Gulf</dd></div><div><dt>${JOBS.length}</dt><dd>Listed programmes</dd></div></dl></div>
  <div class="ds-wall" aria-label="Jump to a destination">${DEST.map((d,i)=>`<button type="button" data-jump="ds-${d.s}" style="--i:${i}">${flag(d.s)}<span>${d.n}</span></button>`).join('')}</div>
 </div>
</div></section>

<section class="section ds-browse"><div class="container">
 <div class="ds-bar reveal">
  <div class="tabs" role="tablist" id="dsTabs">${[['All',DEST.length],['Gulf',gulf],['Europe',DEST.length-gulf]].map((t,i)=>`<button class="tab" role="tab" aria-selected="${i===0}" data-f="${t[0]}">${t[0]==='Europe'?'Europe &amp; Eurasia':t[0]} <span class="ds-count">${t[1]}</span></button>`).join('')}</div>
  <label class="ds-search"><span class="sr-only">Search destinations</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input class="input" id="dsQ" type="search" placeholder="Search country or city"></label>
 </div>
 <p class="ds-result" id="dsRes" aria-live="polite"></p>
 <div class="ds-grid" id="dsGrid">${DEST.map(tile).join('')}</div>
 <div class="empty" id="dsEmpty" hidden><h3>No destination matches your search</h3><p>Looking for a country that isn't listed? <a class="link" href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I am interested in a destination that is not listed on your website.')}" target="_blank" rel="noopener">Ask our team on WhatsApp</a>.</p></div>
</div></section>

<section class="section ground-white"><div class="container">
 ${secHead('At a glance','Compare <em>destinations.</em>')}
 <div class="ds-table reveal" role="table" aria-label="Destination comparison">
  <div class="ds-tr ds-th" role="row"><span role="columnheader">Destination</span><span role="columnheader">Region</span><span role="columnheader">Contract</span><span role="columnheader">Processing</span><span role="columnheader">Listed programmes</span><span role="columnheader"><span class="sr-only">Actions</span></span></div>
  ${DEST.map(d=>{const n=JOBS.filter(j=>j.d===d.s).length;return `<div class="ds-tr" role="row"><span role="cell" class="ds-td-name">${flag(d.s)}${d.n}</span><span role="cell" data-l="Region">${d.r}</span><span role="cell" data-l="Contract">${d.contract||'<i>Ask us</i>'}</span><span role="cell" data-l="Processing">${d.proc||'<i>Ask us</i>'}</span><span role="cell" data-l="Listed">${n||'<i>None yet</i>'}</span><span role="cell"><a class="link-arrow" href="#destination-${d.s}">Explore ${ARROW}</a></span></div>`}).join('')}
 </div>
 <div class="notice" style="margin-top:28px">Visa rules, requirements and timelines differ by country and are confirmed for each opportunity. Nothing on this page is a guarantee of employment or of a visa.</div>
</div></section>
${cta('Can\'t see your <em>destination?</em>')}`};

P.destination=(s)=>{const d=dest(s);if(!d)return P.notfound();const jobs=JOBS.filter(j=>j.d===s);const i=DEST.indexOf(d),nx=DEST[(i+1)%DEST.length];
return `${phero({cr:[['Home','home'],['Destinations','destinations'],[d.n]],eb:`${d.c} · ${d.xy}`,h:`Work and opportunity in <em>${d.n}.</em>`,p:d.i,k:d.k,t:d.t,photo:d.photo,x:`<div class="cluster" style="margin-top:32px"><a class="btn btn--primary" href="#apply-${d.s}">Apply for ${d.n} ${ARROW}</a><a class="btn btn--outline-light" href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I am interested in opportunities in '+d.n+'.')}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`})}
<section class="section"><div class="container detail">
 <div>
  <div class="block reveal"><span class="eyebrow">Overview</span><h2 style="margin-top:20px">About ${d.n}</h2><p class="lead">${d.i}</p></div>
  <div class="block reveal"><h2>Available opportunities</h2>${jobs.length?`<div class="passes">${jobs.map(pass).join('')}</div>${sampleNote('From company materials, to be confirmed before launch.')}`:`<div class="empty"><h3>No open opportunities in ${d.n} right now</h3><p>New roles appear here once verified. Message us on WhatsApp to be told first.</p></div>`}</div>
  <div class="block reveal"><h2>Relevant services</h2><div style="border-top:1px solid var(--line)">${SERV.filter(x=>['visa-consulting','international-recruitment','document-preparation','travel-assistance'].includes(x.s)).map((x,k)=>svcRow(x,k)).join('')}</div></div>
  <div class="block reveal"><h2>Eligibility and documents</h2><ul class="ticks"><li>Valid international passport</li><li>Recent passport photograph</li><li>Up-to-date CV showing relevant experience</li><li>Further documents depending on the role and visa route</li></ul><div class="notice" style="margin-top:24px">Requirements for ${d.n} are confirmed by the company for each opportunity before publication.</div></div>
  <div class="block reveal"><h2>How to apply</h2>${steps4}</div>
  <div class="block reveal"><h2>Questions about ${d.n}</h2>${faqList([[`Can I apply for ${d.n} without a job offer?`,'You can apply for a verified opportunity or request visa consulting. Our team will advise on the right route for you.'],['How long does the process take?','Timelines depend on the employer and the visa route. We explain the expected timeline for your case at consultation.'],FAQ[3]])}</div>
 </div>
 <aside class="aside reveal"><div class="surface"><figure class="media ar-3x2" style="margin:-32px -32px 24px">${d.photo?`<img src="${d.photo}" alt="${d.city}, ${d.n}">`:scene(d.k,d.t)}</figure><span class="code">${d.c}</span><h3 style="margin-top:16px">${d.n}</h3>
  <dl class="facts-list"><div><dt>Region</dt><dd>${d.r}</dd></div><div><dt>Main city</dt><dd>${d.city}</dd></div><div><dt>Listed programmes</dt><dd>${jobs.length}</dd></div></dl>
  <a class="btn btn--primary btn--block" href="#apply-${d.s}">Apply Now</a><a class="btn btn--outline btn--block" style="margin-top:10px" href="#contact">Book a consultation</a></div>
  <a class="link-arrow" style="margin-top:24px" href="#destination-${nx.s}">Next: ${nx.n} ${ARROW}</a></aside>
</div></section>${cta(`Ready for <em>${d.n}?</em>`)}`};

P.services=()=>{const S=k=>SERV.find(x=>x.s===k);const wa=t=>`https://wa.me/2348132999350?text=${encodeURIComponent(t)}`;
const head=(n,k,eb)=>`<span class="sv-num">${n}</span><span class="eyebrow">${eb}</span><h2>${S(k).n.replace(/(\S+)$/,'<em>$1</em>')}</h2>`;
const ctas=(k,apply,ask)=>`<div class="cluster sv-ctas">${apply?`<a class="btn btn--primary" href="${apply}">Apply now ${ARROW}</a>`:''}<a class="btn ${apply?'btn--outline':'btn--secondary'}" href="#service-${k}">Service details</a><a class="link-arrow" href="${wa(ask)}" target="_blank" rel="noopener">Ask on WhatsApp ${ARROW}</a></div>`;
const tr=JOBS.filter(j=>j.d==='turkiye');
return `
<!-- INTRO -->
<section class="sv-hero"><div class="container">
 ${crumbs([['Home','home'],['Services']])}
 <div class="sv-hero__grid">
  <div><span class="eyebrow">Our services</span><h1><span class="line-reveal"><span>Eight services.</span></span><span class="line-reveal"><span style="animation-delay:.12s">One guided <em>journey.</em></span></span></h1></div>
  <p class="lead">One team supports your application, from the right role to your flight.</p>
 </div>
 <nav class="sv-index" aria-label="Services on this page">${[['Find work',['international-recruitment','direct-employment','hospitality-recruitment','cleaning-housekeeping']],['Visas',['visa-consulting','freelance-visa']],['Prepare & travel',['document-preparation','travel-assistance']]].map(g=>`<div><p>${g[0]}</p><ul>${g[1].map(k=>`<li><button type="button" data-jump="sv-${k}"><span>${String(SERV.indexOf(S(k))+1).padStart(2,'0')}</span>${S(k).n}</button></li>`).join('')}</ul></div>`).join('')}</nav>
</div></section>

<!-- GROUP: FIND WORK -->
${mqDest('r')}
<div class="sv-group container"><span>Find work</span></div>

<!-- 1 International Recruitment: wide photo band + split text -->
<section class="section sv-s sv-rec" id="sv-international-recruitment"><div class="container">
 <figure class="ph sv-rec__img reveal-img"><img src="img/city.jpg" alt="Busy European city street at golden hour" loading="lazy"><figcaption>Europe · Gulf</figcaption></figure>
 <div class="sv-rec__body">
  <div class="reveal">${head('01','international-recruitment','Recruitment')}</div>
  <div class="reveal"><p class="lead">We match qualified candidates with employers abroad, from first screening to offer.</p>
   <ul class="ticks sv-ticks">${S('international-recruitment').inc.map(t=>`<li>${t}</li>`).join('')}</ul>
   ${ctas('international-recruitment','#apply','Hello, I would like help finding work abroad.')}</div>
 </div>
</div></section>

<!-- 4 Direct Employment: programme passes -->
<section class="section ground-white sv-s" id="sv-direct-employment"><div class="container sv-split">
 <div class="reveal">${head('04','direct-employment','Employment')}<p class="lead">Apply directly for employment programmes we have listed, through one guided online application.</p>${ctas('direct-employment','#careers','Hello, I am interested in direct employment opportunities.')}</div>
 <div class="sv-passes reveal">${JOBS.filter(j=>j.cat==='Direct Employment').map(j=>{const d=dest(j.d);return `<a class="sv-pass" href="#job-${j.id}"><span class="sv-pass__code">${d.c}</span><span class="sv-pass__main"><small>${d.n}</small><b>${j.t}</b><em>${j.tag}</em></span><span class="sv-pass__go">${ARROW}</span></a>`}).join('')}
  <p class="caption">Current programmes from company materials. Each role and employer is confirmed during the process.</p></div>
</div></section>

<!-- 5 Hospitality: full-bleed photo with overlaid panel -->
<section class="sv-hosp" id="sv-hospitality-recruitment">
 <img class="sv-hosp__bg" src="img/beach.jpg" alt="" loading="lazy">
 <div class="container sv-hosp__in">
  <div class="sv-hosp__panel reveal">${head('05','hospitality-recruitment','Hospitality')}
   <p>Placement support for hotel, restaurant and guest-service roles. Current openings are in hotels and resorts in Türkiye, on 6- or 12-month contracts.</p>
   <ul class="sv-roles">${tr.map(j=>`<li><a href="#job-${j.id}"><b>${j.t}</b><span>${j.cat}</span></a></li>`).join('')}</ul>
   ${ctas('hospitality-recruitment','#apply-turkiye','Hello, I am interested in hotel and resort jobs.')}
  </div>
 </div>
</section>

<!-- 6 Cleaning & Housekeeping: typographic role list -->
<section class="section sv-s" id="sv-cleaning-housekeeping"><div class="container sv-split sv-split--rev">
 <div class="sv-clean reveal" aria-hidden="true"><span>Room attendants</span><span>Maids</span><span>Cleaners</span><span>Stewards</span><span>Dishwashers</span></div>
 <div class="reveal">${head('06','cleaning-housekeeping','Housekeeping')}<p class="lead">Recruitment for professional cleaning and housekeeping positions, including hotel housekeeping and utility roles.</p>
  <dl class="sv-facts"><div><dt>Türkiye</dt><dd>Hotels and resorts, 6 or 12 months</dd></div><div><dt>Kuwait</dt><dd><a class="link" href="#job-16">Cleaning jobs, resident / sponsor visa</a></dd></div><div><dt>Nationalities considered</dt><dd>Nigeria, Ghana, Ethiopia, Ivory Coast</dd></div></dl>
  ${ctas('cleaning-housekeeping','#apply-turkiye','Hello, I am interested in cleaning and housekeeping jobs.')}</div>
</div></section>

<!-- GROUP: VISAS -->
<div class="sv-group sv-group--dark"><div class="container"><span>Visas</span></div></div>

<!-- 2 Visa & Immigration: route diagram on navy -->
<section class="section ground-navy sv-s" id="sv-visa-consulting"><div class="container">
 <div class="sv-split sv-split--top">
  <div class="reveal">${head('02','visa-consulting','Visas')}<p class="lead">Guidance on the right visa route, its requirements and its timeline for your destination, so your application is complete and correct.</p>${ctas('visa-consulting','','Hello, I need advice on a visa for working abroad.')}</div>
  <ol class="sv-route reveal">${[['Assess','We review your destination, purpose and documents to find the right route.'],['Prepare','You receive a checklist and we review your application before submission.'],['Submit','We guide you through appointments and interviews where they apply.'],['Decide','The decision is made by the immigration authority. We keep you informed.']].map((x,i)=>`<li><span>${i+1}</span><div><b>${x[0]}</b><p>${x[1]}</p></div></li>`).join('')}</ol>
 </div>
</div></section>

<!-- 3 Freelance Visa: two country tiles -->
<section class="section sv-s" id="sv-freelance-visa"><div class="container">
 <div class="sv-split sv-split--top">
  <div class="reveal">${head('03','freelance-visa','Visas')}<p class="lead">Support for self-employed and freelance professionals seeking a lawful route to live and work abroad. Current freelance visa routes are for Dubai (2-year visa), Oman and Qatar.</p>${ctas('freelance-visa','#careers','Hello, I am interested in a freelance visa.')}</div>
  <div class="sv-fv reveal">${['dubai','oman','qatar'].map(k=>{const d=dest(k),j=JOBS.find(x=>x.d===k&&x.cat==='Freelance Visa');return `<a class="sv-fv__tile" href="#job-${j.id}"><span class="sv-fv__art">${d.photo?`<img src="${d.photo}" alt="" loading="lazy">`:scene(d.k,d.t)}</span><span class="sv-fv__cap"><span class="code">${d.c}</span><b>${d.n}</b><small>Freelance visa</small></span></a>`}).join('')}
   <div class="sv-fv__req"><p>Typical requirements</p><ul>${GULF_REQ.map(r=>`<li>${r}</li>`).join('')}</ul></div></div>
 </div>
</div></section>

<!-- GROUP: PREPARE & TRAVEL -->
<div class="sv-group container"><span>Prepare &amp; travel</span></div>

<!-- 7 Document Preparation: document stack visual -->
<section class="section ground-white sv-s" id="sv-document-preparation"><div class="container sv-split">
 <div class="sv-docs reveal" aria-hidden="true">
  <div class="sv-doc sv-doc--3"></div><div class="sv-doc sv-doc--2"></div>
  <div class="sv-doc sv-doc--1"><p>Document checklist</p><ul><li>Passport data page</li><li>Passport photograph</li><li>CV</li><li>Certificates</li><li>Medical fitness certificate</li></ul><span class="sv-doc__stamp">Checked</span></div>
 </div>
 <div class="reveal">${head('07','document-preparation','Documents')}<p class="lead">Help organising, checking and preparing the documents each application needs, so nothing is missing or incorrect.</p>
  <ul class="ticks sv-ticks">${S('document-preparation').inc.map(t=>`<li>${t}</li>`).join('')}</ul>${ctas('document-preparation','#apply','Hello, I need help preparing my documents.')}</div>
</div></section>

<!-- 8 Travel Assistance: boarding pass visual -->
<section class="section sv-s" id="sv-travel-assistance"><div class="container sv-split sv-split--rev">
 <div class="sv-bp reveal" aria-hidden="true">
  <div class="sv-bp__main"><p>Boarding pass</p><div class="sv-bp__route"><span><b>ABV</b>Abuja</span><i></i><span><b>DOH</b>Doha</span></div><dl><div><dt>Passenger</dt><dd>Your name</dd></div><div><dt>Support</dt><dd>Door to arrival</dd></div></dl></div>
  <div class="sv-bp__stub"><b>UDC</b><span>Travel</span></div>
 </div>
 <div class="reveal">${head('08','travel-assistance','Travel')}<p class="lead">Practical support with travel arrangements once your move is confirmed, from your pre-departure checklist to arrival information.</p>
  <ul class="ticks sv-ticks">${S('travel-assistance').inc.map(t=>`<li>${t}</li>`).join('')}</ul><p class="caption" style="margin-top:12px">Some programmes include the flight ticket, as stated on each listing.</p>${ctas('travel-assistance','','Hello, I would like help with travel arrangements.')}</div>
</div></section>

<!-- HONEST PROMISE -->
<section class="section ground-paper sv-promise"><div class="container sv-promise__grid reveal">
 <div><span class="eyebrow">Our promise</span><h2>What we can <em>and cannot</em> promise.</h2></div>
 <div class="sv-promise__cols">
  <div><p class="sv-promise__t">We will</p><ul class="ticks"><li>Explain every requirement before you apply</li><li>Prepare and review your application carefully</li><li>Keep you informed at every stage</li><li>Explain fees at consultation, before you commit</li></ul></div>
  <div><p class="sv-promise__t">We cannot</p><ul class="sv-cannot"><li>Guarantee a job offer: employers make hiring decisions</li><li>Guarantee a visa: immigration authorities decide every application</li><li>Promise timelines that depend on employers or governments</li></ul></div>
 </div>
</div></section>
${cta('Not sure which service <em>you need?</em>')}`};

P.service=(s)=>{const x=serv(s);if(!x)return P.notfound();const i=SERV.indexOf(x),nx=SERV[(i+1)%SERV.length];const ks=['towers','dome','fortress','tower','columns','cathedral','mountains','tower'];
return `${phero({cr:[['Home','home'],['Services','services'],[x.n]],eb:`Service ${String(i+1).padStart(2,'0')}`,h:x.n.replace(/(\S+)$/,'<em>$1.</em>'),p:x.d,k:ks[i],t:i%2?'#C9A24A':'#F2600F'})}
<section class="section"><div class="container detail">
 <div>
  <div class="block reveal"><span class="eyebrow">Who it's for</span><p class="lead" style="margin-top:20px">${x.who}</p></div>
  <div class="block reveal"><h2>What's included</h2><ul class="ticks">${x.inc.map(t=>`<li>${t}</li>`).join('')}</ul></div>
  <div class="block reveal"><h2>Where we offer it</h2><div class="cluster" style="gap:10px">${DEST.map(d=>`<a class="code" style="text-decoration:none" href="#destination-${d.s}">${d.c}</a>`).join('')}</div><p class="caption" style="margin-top:12px">Availability per destination is confirmed at consultation.</p></div>
  <div class="block reveal"><h2>Requirements</h2><p class="text">Requirements depend on the destination and the opportunity. You'll see the exact list for your case before you apply, and our team will check your documents with you.</p></div>
  <div class="block reveal"><h2>How it works</h2>${steps4}</div>
 </div>
 <aside class="aside reveal"><div class="surface"><span class="eyebrow">Get started</span><h3 style="margin:16px 0 12px">${x.n}</h3><p class="caption" style="margin-bottom:24px">Fees are explained at your consultation before you commit.</p><a class="btn btn--primary btn--block" href="#apply">Apply Now</a><a class="btn btn--outline btn--block" style="margin-top:10px" href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I would like to know more about '+x.n+'.')}" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
 <a class="link-arrow" style="margin-top:24px" href="#service-${nx.s}">Next: ${nx.n} ${ARROW}</a></aside>
</div></section>${cta()}`};

const facts=j=>{const d=dest(j.d);return [['Destination',d.n],['Category',j.cat],['Type',j.ty],['Contract',j.contract||'Confirmed at consultation'],['Processing',j.proc||'Confirmed at consultation'],['Travel',/flight/i.test(j.tag)?'Flight ticket included':'Explained at consultation'],...(j.salary?[['Salary',j.salary]]:[]),['Fee','Explained at consultation']]};
const jobRow=j=>{const d=dest(j.d);const chips=[j.contract&&`<span>${j.contract}</span>`,j.proc&&`<span>${j.proc}</span>`,/flight/i.test(j.tag)&&`<span class="is-gold">Flight ticket included</span>`].filter(Boolean).join('');
 return `<article class="jb" data-id="${j.id}">
  <div class="jb__row">
   <span class="jb__code"><b>${d.c}</b><small>${d.r==='Gulf'?'Gulf':'Europe'}</small></span>
   <div class="jb__main"><p class="jb__dest">${d.n} · ${j.cat}</p><h3><a href="#job-${j.id}">${j.t}</a></h3>${chips?`<div class="jb__chips">${chips}</div>`:''}</div>
   <div class="jb__acts"><button class="jb__more" type="button" aria-expanded="false" aria-controls="jbd-${j.id}">Quick view <i aria-hidden="true"></i></button><a class="btn btn--primary btn--sm" href="#apply-job-${j.id}">Apply Now</a></div>
  </div>
  <div class="jb__drawer" id="jbd-${j.id}"><div><div class="jb__detail">
   <div><p class="jb__h">Overview</p><p>${j.about}</p><a class="link-arrow" href="#job-${j.id}">Full details ${ARROW}</a></div>
   <div><p class="jb__h">Requirements</p><ul>${j.req.map(r=>`<li>${r}</li>`).join('')}</ul></div>
   <dl>${facts(j).slice(3).map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
  </div></div></div>
 </article>`};
P.careers=()=>{const cats=[...new Set(JOBS.map(j=>j.cat))];const dests=[...new Set(JOBS.map(j=>j.d))];
return `
<section class="jb-hero"><div class="container">
 ${crumbs([['Home','home'],['Jobs']])}
 <div class="jb-hero__grid">
  <div><span class="eyebrow">Jobs &amp; international opportunities</span><h1><span class="line-reveal"><span>Opportunities,</span></span><span class="line-reveal"><span style="animation-delay:.12s">clearly <em>explained.</em></span></span></h1>
  <p class="lead">Employment programmes, visa routes and work opportunities across Europe and the Gulf.</p></div>
  <div class="jb-board" aria-hidden="true"><p class="jb-board__t"><span>Now listing</span><span>${JOBS.length} programmes</span></p>${dests.slice(0,6).map(k=>{const d=dest(k),n=JOBS.filter(j=>j.d===k).length;return `<p class="jb-board__r"><b>${d.c}</b><span>${d.n}</span><em>${n} listed</em></p>`}).join('')}<p class="jb-board__r jb-board__more"><span>+ ${dests.length-6} more destinations</span></p></div>
 </div>
 <div class="jb-quick" role="group" aria-label="Quick filters">${cats.map(c=>`<button type="button" data-qc="${c}">${c} <span>${JOBS.filter(j=>j.cat===c).length}</span></button>`).join('')}</div>
</div></section>

<section class="section jb-browse"><div class="container jb-layout">
 <aside class="jb-filters" id="jbF" aria-label="Filter opportunities">
  <div class="jb-filters__head"><p>Filter</p><button type="button" class="jb-close" id="jbClose" aria-label="Close filters">✕</button></div>
  <label class="field"><span class="label">Search</span><input class="input" id="jbQ" type="search" placeholder="Title, country or category"></label>
  <fieldset class="jb-fs"><legend class="label">Region</legend>${['All','Gulf','Europe'].map((r,i)=>`<label class="check"><input type="radio" name="jbR" value="${r}"${i?'':' checked'}> ${r==='Europe'?'Europe &amp; Eurasia':r}</label>`).join('')}</fieldset>
  <fieldset class="jb-fs"><legend class="label">Category</legend>${cats.map(c=>`<label class="check"><input type="checkbox" name="jbC" value="${c}"> ${c} <span class="jb-n">${JOBS.filter(j=>j.cat===c).length}</span></label>`).join('')}</fieldset>
  <label class="field"><span class="label">Destination</span><select class="select" id="jbD"><option value="">All destinations</option>${dests.map(k=>`<option value="${k}">${dest(k).n}</option>`).join('')}</select></label>
  <button type="button" class="btn btn--outline btn--block" id="jbReset">Clear filters</button>
  <button type="button" class="btn btn--primary btn--block jb-show" id="jbShow">Show results</button>
 </aside>
 <div class="jb-results">
  <div class="jb-top"><p id="jbCount" aria-live="polite"></p><button type="button" class="btn btn--outline btn--sm jb-open" id="jbOpen" aria-controls="jbF" aria-expanded="false">Filters <span id="jbFn"></span></button><label class="jb-sort"><span>Sort</span><select class="select" id="jbS"><option value="d">Destination A–Z</option><option value="r">Region</option><option value="c">Category</option></select></label></div>
  <div class="jb-active" id="jbActive"></div>
  <div id="jbList"></div>
  <div class="empty" id="jbEmpty" hidden><h3>No opportunities match these filters</h3><p>Try clearing a filter, or <a class="link" href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I am looking for an opportunity that is not listed on your website.')}" target="_blank" rel="noopener">ask our team on WhatsApp</a> to be told when something new is listed.</p></div>
  <div class="notice" style="margin-top:32px">All listings come from company materials and are confirmed before launch. Fees are explained at consultation. No listing guarantees employment or a visa.</div>
 </div>
</div></section>
${cta('Found the right <em>opportunity?</em>')}`};

P.job=(id)=>{const j=job(id);if(!j)return P.notfound();const d=dest(j.d);const sim=JOBS.filter(x=>x.id!==j.id&&(x.cat===j.cat||x.d===j.d)).slice(0,3);
const wa=`https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I have a question about '+j.t+' in '+d.n+'.')}`;
return `
<section class="jd-hero"><div class="jd-hero__art">${d.photo?`<img src="${d.photo}" alt="">`:scene(d.k,d.t,'xMaxYMax slice')}</div><div class="container">
 ${crumbs([['Home','home'],['Jobs','careers'],[j.t]])}
 <div class="jd-hero__in"><span class="jd-code">${d.c}</span><div>
  <p class="jd-dest">${d.n} · ${d.r}</p><h1>${j.t}</h1>
  <div class="jd-chips"><span>${j.cat}</span>${j.ty.toLowerCase()!==j.cat.toLowerCase()?`<span>${j.ty}</span>`:''}${j.tag?`<span class="is-gold">${j.tag}</span>`:''}<span class="is-src">From company materials</span></div>
 </div></div>
</div></section>
<section class="section"><div class="container jd-layout">
 <div>
  <dl class="jd-facts reveal">${facts(j).map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
  ${[`<h2>Overview</h2><p class="lead">${j.about}</p>${j.d==='turkiye'?'<p class="text" style="margin-top:12px">Nationalities considered: Nigeria, Ghana, Ethiopia and Ivory Coast.</p>':''}`,
   j.incl?`<h2>${j.inclT}</h2><ul class="ticks jd-cols">${j.incl.map(x=>`<li>${x}</li>`).join('')}</ul>`:'',
   `<h2>${j.respT||'Responsibilities'}</h2><ul class="ticks${j.resp.length>4?' jd-cols':''}">${j.resp.map(x=>`<li>${x}</li>`).join('')}</ul>`,
   `<h2>Requirements</h2><ul class="ticks">${j.req.map(x=>`<li>${x}</li>`).join('')}</ul><p class="caption" style="margin-top:14px">As stated in company materials. Final requirements are confirmed for each applicant.</p>`,
   `<h2>How to apply</h2><ol class="jd-how">${['Select Apply Now and confirm this opportunity','Review the requirements and prepare your documents','Complete the guided form and upload your documents','Receive your reference number and next steps'].map(x=>`<li>${x}</li>`).join('')}</ol><a class="btn btn--primary" style="margin-top:24px" href="#apply-job-${j.id}">Apply for this opportunity ${ARROW}</a>`
  ].filter(Boolean).map((x,n)=>`<div class="jd-sec reveal"><span class="jd-sec__n">${String(n+1).padStart(2,'0')}</span><div>${x}</div></div>`).join('')}
 </div>
 <aside class="aside"><div class="jd-card reveal"><span class="code">${d.c}</span><h3>${j.t}</h3><p>${d.n}</p>
  <a class="btn btn--primary btn--block" href="#apply-job-${j.id}">Apply Now</a><a class="btn btn--outline btn--block" style="margin-top:10px" href="${wa}" target="_blank" rel="noopener">Ask about this opportunity</a>
  <p class="caption" style="margin-top:16px">Fees are explained at consultation, before you commit. Employment and visa decisions rest with employers and authorities.</p></div>
  <a class="link-arrow" style="margin-top:24px" href="#careers">All opportunities ${ARROW}</a></aside>
</div></section>
${sim.length?`<section class="section ground-white"><div class="container">${secHead('Similar opportunities','You may also <em>consider.</em>')}<div class="jb-list-static">${sim.map(jobRow).join('')}</div></div></section>`:''}`};

/* Service landing pages named in the brief route to their service detail */
P['visa-immigration']=()=>P.service('visa-consulting');P['freelance-visa']=()=>P.service('freelance-visa');P['hospitality']=()=>P.service('hospitality-recruitment');P['cleaning']=()=>P.service('cleaning-housekeeping');

P.pricing=()=>`${phero({cr:[['Home','home'],['Pricing & Packages']],eb:'Pricing & packages',h:'Clear packages, <em>no surprises.</em>',p:'Choose the level of support you need. Fees are confirmed in writing at your consultation, before you commit.',k:'columns',t:'#C9A24A'})}
<section class="section"><div class="container">
 <div class="pkgs reveal">${[['Consultation','Start with advice','For applicants exploring their options.',['One-to-one consultation','Destination and route assessment','Personal document checklist'],0],['Application Support','Guided application','For applicants ready to apply for a verified role.',['Everything in Consultation','Guided online application','Document preparation and review','Interview preparation'],1],['Full Journey','End-to-end','For applicants who want support all the way to arrival.',['Everything in Application Support','Visa application guidance','Travel assistance','Pre-departure briefing'],0]].map(p=>`<article class="pkg${p[4]?' pkg--feature':''}"><span class="eyebrow"${p[4]?' style="color:var(--gold-500)"':''}>${p[1]}</span><h3>${p[0]}</h3><p class="caption"${p[4]?' style="color:rgba(255,255,255,.7)"':''}>${p[2]}</p><p class="price">Fee confirmed at consultation</p><ul class="ticks">${p[3].map(t=>`<li>${t}</li>`).join('')}</ul><a class="btn ${p[4]?'btn--primary':'btn--secondary'} btn--block" href="#contact">Book a consultation</a></article>`).join('')}</div>
 ${sampleNote('Package structure for review. Prices are published only once confirmed by the company.')}
</div></section>
<section class="section ground-white"><div class="container split split--5-7 split--top"><div class="reveal"><span class="eyebrow">Pricing questions</span><h2 style="margin-top:24px">Good to <em>know.</em></h2></div><div class="reveal">${faqList([FAQ[6],['Do you charge employers or applicants?','Fee arrangements are explained for each service and opportunity at consultation.'],['How are payments handled?','Payment arrangements and confirmations are explained at your consultation, before you commit.']])}</div></div></section>${cta()}`;

P.process=()=>`${phero({cr:[['Home','home'],['Application Process']],eb:'Application process',h:'How your application <em>moves forward.</em>',p:'A clear, step-by-step journey from choosing a destination to receiving your reference number.',k:'cathedral',t:'#F2600F'})}
<section class="section"><div class="container">${steps4}</div></section>
<section class="section ground-white"><div class="container split split--5-7 split--top">
 <div class="reveal"><span class="eyebrow">In detail</span><h2 style="margin-top:24px">Six steps, <em>one guided form.</em></h2><p class="text" style="margin-top:20px">The online application walks you through each stage. You can go back and edit at any point before submitting.</p><a class="btn btn--primary" style="margin-top:32px" href="#apply">Start your application ${ARROW}</a></div>
 <ol class="reveal" style="list-style:none;margin:0;padding:0">${STEPS.map(x=>x[0]+': '+x[1].toLowerCase()).concat(['Receive your reference number and confirmation']).map((t,i)=>`<li style="display:grid;grid-template-columns:56px 1fr;gap:16px;padding:18px 0;border-bottom:1px solid var(--line)"><span class="mono" style="color:var(--gold-700)">${String(i+1).padStart(2,'0')}</span><span class="h4" style="font-family:var(--font-display)">${t}</span></li>`).join('')}</ol>
</div></section>
<section class="section"><div class="container split">
 <div class="reveal"><span class="eyebrow">Before you start</span><h2 style="margin-top:24px">Have these <em>ready.</em></h2></div>
 <ul class="ticks reveal"><li>Your international passport (biodata page)</li><li>A recent passport photograph</li><li>Your CV</li><li>Educational or trade certificates, if relevant</li><li>An email address and phone number you check often</li></ul>
</div></section>${cta()}`;

P.faqs=()=>`${phero({cr:[['Home','home'],['FAQs']],eb:'FAQs',h:'Questions, <em>answered.</em>',p:'Straight answers about applying, documents, destinations and fees.',k:'mountains',t:'#C9A24A'})}
<section class="section"><div class="container split split--5-7 split--top">
 <div class="reveal sticky-h"><span class="eyebrow">Still have a question?</span><h2 class="h3" style="margin:20px 0 12px">Our team is <em>happy to help.</em></h2><p class="text">Message us on WhatsApp or send an enquiry, and a consultant will reply.</p><div class="cluster" style="margin-top:24px"><a class="btn btn--primary" href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I have a question.')}" target="_blank" rel="noopener">Ask on WhatsApp</a><a class="btn btn--outline" href="#contact">Contact us</a></div>${sampleNote('Draft answers for company review and approval.')}</div>
 <div class="reveal">${faqList(FAQ)}</div>
</div></section>${cta()}`;

const ico={phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5h16v11H8l-4 4z"/></svg>',mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/></svg>'};
const WA='https://wa.me/2348132999350';
const CI_WA='<svg class="ci ci--wa" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>',CI_PH='<svg class="ci ci--ph" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';const waT=t=>`${WA}?text=${encodeURIComponent(t)}`;
const MAPS='https://www.google.com/maps/search/?api=1&query=Kuje+Ultra+Modern+Shopping+Mall+Kuje+Abuja';
const ADDR='Suite B0143/44, Kuje Ultra Modern Shopping Mall, Kuje, Abuja, Nigeria';
const WAICO='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>';
P.contact=()=>`
<!-- 1 · INTRO -->
<section class="ct-hero"><div class="container">
 ${crumbs([['Home','home'],['Contact Us']])}
 <div class="ct-hero__grid">
  <div><span class="eyebrow">Contact us</span>
   <h1><span class="line-reveal"><span>Let's talk about</span></span><span class="line-reveal"><span style="animation-delay:.12s">your next <em>move.</em></span></span></h1>
   <p class="lead">WhatsApp us, call, send an enquiry or visit our office in Kuje, Abuja.</p>
   <div class="ct-hero__acts"><a class="btn btn--primary btn--lg ct-wa" href="${waT('Hello Universal Destination Consulting, I would like to make an enquiry.')}" target="_blank" rel="noopener">${WAICO} Chat on WhatsApp</a><a class="btn btn--outline-light btn--lg" href="tel:+2348132999350">Call +234 813 299 9350</a></div>
  </div>
  <div class="ct-card" aria-hidden="true">
   <div class="ct-card__top"><img class="brand-logo brand-logo--card" src="logo-t.png" alt=""><span class="ct-card__xy">8.88° N · 7.23° E</span></div>
   <p class="ct-card__k">Head office</p><p class="ct-card__v">Suite B0143/44<br>Kuje Ultra Modern Shopping Mall<br>Kuje, Abuja</p>
   <div class="ct-card__row"><span>${CI_WA}WhatsApp</span><b>+234 813 299 9350</b></div>
   <div class="ct-card__row"><span>${CI_PH}Phone</span><b>+234 907 889 9537</b></div>
   <div class="ct-card__row"><span>${CI_PH}Phone</span><b>+234 813 021 5476</b></div>
  </div>
 </div>
</div></section>

<!-- 2–4 · CONTACT INFORMATION -->
<section class="section ct-info"><div class="container">
 ${secHead('Contact information','Choose the way that <em>suits you.</em>')}
 <div class="ct-grid reveal">
  <article class="ct-wa-tile">
   <span class="ct-wa-tile__ico">${WAICO}</span>
   <p class="ct-k">WhatsApp · fastest reply</p>
   <h3>+234 813 299 9350</h3>
   <p>Start with a topic:</p>
   <div class="ct-topics">${[['I want to apply','Hello, I would like to apply for an opportunity.'],['Türkiye hotel jobs','Hello, I am interested in the hotel and resort jobs in Türkiye.'],['Gulf visas','Hello, I have a question about Gulf visa programmes.'],['Europe work programmes','Hello, I am interested in the Europe work programmes.'],['Fees and payment','Hello, I would like to know about fees and payment.']].map(t=>`<a href="${waT(t[1])}" target="_blank" rel="noopener">${t[0]}</a>`).join('')}</div>
   <a class="btn btn--primary btn--block" href="${waT('Hello Universal Destination Consulting, I would like to make an enquiry.')}" target="_blank" rel="noopener">Open WhatsApp chat ${ARROW}</a>
  </article>
  <article class="ct-lines">
   <p class="ct-k">Telephone</p>
   ${[['+2348132999350','+234 813 299 9350','Main line · also on WhatsApp'],['+2349078899537','+234 907 889 9537','Additional line'],['+2348130215476','+234 813 021 5476','Additional line']].map(n=>`<a class="ct-line" href="tel:${n[0]}"><span class="ct-line__ico" aria-hidden="true">${ico.phone}</span><span><b>${n[1]}</b><small>${n[2]}</small></span><span class="ct-line__go">Call ${ARROW}</span></a>`).join('')}
   <p class="caption" style="margin-top:14px">If a call link doesn't open on your device, dial the number shown.</p>
  </article>
  <article class="ct-side">
   <div class="ct-mini"><span class="ct-line__ico" aria-hidden="true">${ico.mail}</span><div><p class="ct-k">Email</p><b>To be published</b><small>The company email address will appear here once it is confirmed.</small></div></div>
   <div class="ct-mini"><span class="ct-line__ico" aria-hidden="true">${ico.pin}</span><div><p class="ct-k">Office</p><b>Kuje, Abuja</b><small>Suite B0143/44, Kuje Ultra Modern Shopping Mall</small><a class="link-arrow" data-jump="ct-office" href="#contact">See location ${ARROW}</a></div></div>
   <div class="ct-mini"><span class="ct-line__ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><div><p class="ct-k">Office hours</p><b>To be confirmed</b><small>Please call or message before visiting.</small></div></div>
  </article>
 </div>
</div></section>

<!-- 5 · ENQUIRY FORM -->
<section class="section ground-white"><div class="container ct-form-wrap">
 <div class="reveal ct-form-intro"><span class="eyebrow">Send an enquiry</span><h2>How can we <em>help?</em></h2><p class="text">Tell us a little about what you are looking for. Our team replies by your preferred method.</p>
  <ul class="ticks" style="margin-top:28px"><li>Questions about a destination or opportunity</li><li>Help choosing the right service</li><li>Follow-up on an application, with your reference</li></ul>
  <p class="caption" style="margin-top:24px">Ready to apply now? <a class="link" href="#apply">Start your application</a></p></div>
 <div class="reveal"><div class="ct-form" id="ctBox">
  <form id="cform" novalidate>
   <fieldset class="ap-group" style="padding-top:0"><legend><span>Your details</span></legend>
    <div class="two"><div class="field" data-f="cn"><label class="label" for="cn">Full name <span class="req" aria-hidden="true">*</span></label><input class="input" id="cn" autocomplete="name" required><span class="error-msg" id="cn-e" role="alert" hidden></span></div>
    <div class="field" data-f="cp"><label class="label" for="cp">Phone or WhatsApp <span class="req" aria-hidden="true">*</span></label><input class="input" id="cp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+234 813 000 0000" required><span class="error-msg" id="cp-e" role="alert" hidden></span></div></div>
    <div class="field" data-f="ce" style="margin-top:20px"><label class="label" for="ce">Email address <span class="opt">Optional</span></label><input class="input" id="ce" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com"><span class="error-msg" id="ce-e" role="alert" hidden></span></div>
   </fieldset>
   <fieldset class="ap-group"><legend><span>Your enquiry</span></legend>
    <div class="two"><div class="field"><label class="label" for="cs">Enquiry about</label><select class="select" id="cs"><option>General enquiry</option><option>An application I have submitted</option>${SERV.map(x=>`<option>${x.n}</option>`).join('')}</select></div>
    <div class="field"><label class="label" for="cd">Destination <span class="opt">Optional</span></label><select class="select" id="cd"><option value="">Not sure yet</option>${DEST.map(d=>`<option>${d.n}</option>`).join('')}</select></div></div>
    <div class="field" style="margin-top:20px" id="refWrap" hidden><label class="label" for="cr">Application reference <span class="opt">Optional</span></label><input class="input" id="cr" placeholder="e.g. UDC-2612-1234"></div>
    <div class="field" data-f="cm" style="margin-top:20px"><label class="label" for="cm">Message <span class="req" aria-hidden="true">*</span></label><textarea class="textarea" id="cm" maxlength="800" rows="5" required placeholder="How can we help?"></textarea><span class="ap-count" data-for="cm">0 / 800</span><span class="error-msg" id="cm-e" role="alert" hidden></span></div>
    <div class="field" style="margin-top:20px"><span class="label" id="cpm-l">Reply to me by</span><div class="ap-pills" role="radiogroup" aria-labelledby="cpm-l">${['WhatsApp','Phone call','Email'].map((x,i)=>`<label class="ap-pill"><input type="radio" name="cpm" value="${x}"${i?'':' checked'}><span>${x}</span></label>`).join('')}</div><span class="error-msg" id="cpm-e" role="alert" hidden></span></div>
   </fieldset>
   <div class="ap-consent" data-f="cc" style="margin-top:24px"><label class="check"><input type="checkbox" id="cc"> <span>I agree to be contacted about this enquiry and have read the <a class="link" href="#privacy" target="_blank">Privacy Policy</a>.</span></label><span class="error-msg" id="cc-e" role="alert" hidden></span></div>
   <button class="btn btn--primary btn--lg btn--block" style="margin-top:28px" type="submit" id="csend">Send enquiry ${ARROW}</button>
  </form></div></div>
</div></section>

<!-- 6 · OFFICE LOCATION -->
<section class="section ground-navy ct-office" id="ct-office"><div class="container ct-office__grid">
 <div class="ct-map reveal">
  <svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrative map: Kuje lies south of Nnamdi Azikiwe International Airport, south-west of Abuja city centre">
   <rect width="640" height="480" fill="#EEF0EC"/>
   <g fill="#DDE8D6"><path d="M0 0h180l-40 90-90 40L0 120z"/><path d="M420 300l120-30 100 40v170H460z"/><ellipse cx="120" cy="300" rx="70" ry="40"/><ellipse cx="470" cy="190" rx="50" ry="26"/></g>
   <path d="M-10 250 C80 230 140 270 200 250 S300 300 360 330 S520 360 650 340" fill="none" stroke="#C7DCEF" stroke-width="10" stroke-linecap="round"/>
   <g fill="#E1E3E6"><rect x="500" y="30" width="34" height="22" rx="2"/><rect x="540" y="30" width="40" height="22" rx="2"/><rect x="586" y="30" width="34" height="22" rx="2"/><rect x="500" y="58" width="34" height="26" rx="2"/><rect x="540" y="58" width="40" height="26" rx="2"/><rect x="586" y="58" width="34" height="26" rx="2"/><rect x="540" y="90" width="40" height="20" rx="2"/><rect x="586" y="90" width="34" height="20" rx="2"/></g>
   <g fill="#E1E3E6"><rect x="196" y="360" width="22" height="16" rx="2"/><rect x="222" y="352" width="18" height="12" rx="2"/><rect x="262" y="356" width="22" height="16" rx="2"/><rect x="206" y="396" width="26" height="14" rx="2"/><rect x="262" y="392" width="20" height="18" rx="2"/><rect x="236" y="410" width="22" height="12" rx="2"/></g>
   <g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M0 170 L640 120 M80 0 L130 480 M400 0 L430 480 M0 430 L640 410" stroke="#fff" stroke-width="6"/>
    <path d="M0 170 L640 120 M80 0 L130 480 M400 0 L430 480 M0 430 L640 410" stroke="#D9DCE0" stroke-width="1"/>
    <path d="M640 70 C540 100 430 140 330 190 L300 205" stroke="#E7B651" stroke-width="12"/>
    <path d="M640 70 C540 100 430 140 330 190 L300 205" stroke="#F6D27C" stroke-width="8"/>
    <path d="M300 205 C290 260 270 310 246 372 L232 480" stroke="#E7B651" stroke-width="10"/>
    <path d="M300 205 C290 260 270 310 246 372 L232 480" stroke="#F6D27C" stroke-width="6.5"/>
   </g>
   <g transform="rotate(-24 300 168)"><rect x="236" y="160" width="130" height="12" rx="2" fill="#C9CDD3"/><path d="M244 166h114" stroke="#fff" stroke-width="1" stroke-dasharray="6 5"/></g>
   <g font-family="Manrope, system-ui, sans-serif" font-weight="700" fill="#3E4A5C">
    <text x="498" y="134" font-size="13">Abuja City Centre</text>
    <text x="168" y="138" font-size="12">Nnamdi Azikiwe</text><text x="168" y="153" font-size="12">Int'l Airport</text>
    <text x="168" y="378" font-size="15" fill="#0A1D40">Kuje</text>
    <text font-size="10.5" fill="#8A6A1E" font-weight="500"><textPath href="#airportRd" startOffset="20%">AIRPORT ROAD</textPath></text>
    <text font-size="10.5" fill="#8A6A1E" font-weight="500"><textPath href="#kujeRd" startOffset="18%">KUJE ROAD</textPath></text>
   </g>
   <path id="airportRd" d="M340 175 C430 132 520 96 610 70" fill="none"/>
   <path id="kujeRd" d="M286 230 C278 270 266 305 250 350" fill="none"/>
   <g class="ct-pin"><circle cx="246" cy="372" r="34" fill="#F2600F" fill-opacity=".14"/><circle cx="246" cy="372" r="16" fill="#F2600F" fill-opacity=".22"/><path d="M246 372c-12-15-18-25-18-33a18 18 0 0 1 36 0c0 8-6 18-18 33z" fill="#F2600F" stroke="#fff" stroke-width="2"/><circle cx="246" cy="339" r="6" fill="#fff"/></g>
   <g transform="translate(34 40)"><circle r="18" fill="#fff" stroke="#D9DCE0"/><path d="M0-11l5 13H-5z" fill="#F2600F"/><text y="14" font-size="9" text-anchor="middle" font-family="Manrope, sans-serif" fill="#3E4A5C">N</text></g>
   <text x="620" y="466" text-anchor="end" font-size="10" font-family="Manrope, sans-serif" fill="#8A93A3">ILLUSTRATIVE · NOT TO SCALE</text>
  </svg>
  <div class="ct-map__label"><span class="ct-map__pin">${ico.pin}</span><div><b>Kuje Ultra Modern Shopping Mall</b><small>Suite B0143/44 · Kuje, Abuja</small></div></div>
 </div>
 <div class="reveal">
  <span class="eyebrow">Office location</span><h2>Visit us in <em>Kuje, Abuja.</em></h2>
  <p class="text">Inside Kuje Ultra Modern Shopping Mall, south of Nnamdi Azikiwe International Airport. Please call or WhatsApp before you visit.</p>
  <dl class="ct-addr"><div><dt>Address</dt><dd>Suite B0143/44<br>Kuje Ultra Modern Shopping Mall<br>Kuje, Abuja, Nigeria</dd></div><div><dt>Before you visit</dt><dd>Call +234 813 299 9350</dd></div></dl>
  <div class="cluster" style="margin-top:28px"><a class="btn btn--primary" href="${MAPS}" target="_blank" rel="noopener">Open in Google Maps ${ARROW}</a><button type="button" class="btn btn--outline-light" id="copyAddr">Copy address</button><span class="caption" id="copyAddrMsg" aria-live="polite" style="color:rgba(255,255,255,.7)"></span></div>
  <p class="caption" style="margin-top:16px;color:rgba(255,255,255,.55)">Illustrative map. Use Google Maps for directions.</p>
 </div>
</div></section>

<!-- 7 · CTA -->
<section class="section ct-cta"><div class="container"><div class="ct-cta__grid reveal">
 <div><span class="eyebrow">Ready when you are</span><h2>Start your journey <em>today.</em></h2><p class="text">Apply online in about ten minutes, or explore the opportunities available now.</p></div>
 <div class="ct-cta__acts"><a class="btn btn--primary btn--lg" href="#apply">Apply Now ${ARROW}</a><a class="btn btn--outline btn--lg" href="#careers">View opportunities</a></div>
</div></div></section>`;

const TBC=t=>`<mark class="lg-tbc" title="To be confirmed by the company">${t}</mark>`;
const legal=(key,title,intro,secs)=>`
<section class="lg-hero"><div class="container">${crumbs([['Home','home'],[title]])}
 <span class="eyebrow">Legal</span><h1>${title}</h1><p class="lead">${intro}</p>
 <div class="lg-meta"><span><b>Last updated</b> 10 December 2026</span><span><b>Status</b> Draft for legal review</span><span><b>Applies to</b> universaldestination.com</span></div>
</div></section>
<section class="section lg"><div class="container lg__grid">
 <nav class="lg-toc" aria-label="On this page"><p>On this page</p><ol>${secs.map((x,i)=>`<li><button type="button" data-jump="lg-${key}-${i}">${x[0]}</button></li>`).join('')}</ol>
  <div class="lg-toc__help"><p>Questions about this ${key==='privacy'?'policy':'agreement'}?</p><a href="https://wa.me/2348132999350" target="_blank" rel="noopener">${CI_WA}+234 813 299 9350</a><a href="#contact">Contact us →</a></div></nav>
 <article class="lg-body">
  <div class="notice notice--warning">Draft prepared for Universal Destination Consulting. Highlighted items must be confirmed by the company, and the full text reviewed by a qualified Nigerian lawyer, before publication.</div>
  ${secs.map((x,i)=>`<section class="lg-sec" id="lg-${key}-${i}"><h2><span>${String(i+1).padStart(2,'0')}</span>${x[0]}</h2>${x[1]}</section>`).join('')}
 </article>
</div></section>`;
P.privacy=()=>legal('privacy','Privacy Policy','How Universal Destination Consulting collects, uses and protects your personal information when you use our website, contact us or apply for an opportunity.',[
 ['Who we are',`<p>Universal Destination Consulting ("we", "us") is an international employment, recruitment, visa and travel consultancy located at Suite B0143/44, Kuje Ultra Modern Shopping Mall, Kuje, Abuja, Nigeria. We are the data controller for the personal information described in this policy.</p><p>We process personal data in line with the <b>Nigeria Data Protection Act 2023</b> and guidance issued by the Nigeria Data Protection Commission (NDPC).</p>`],
 ['Information we collect',`<p>We collect only what we need for the service you request:</p><ul><li><b>Identity details:</b> full name, date of birth, nationality and passport number.</li><li><b>Contact details:</b> email address, phone and WhatsApp number, city and country of residence.</li><li><b>Application details:</b> chosen destination, service or opportunity, occupation, experience and any message you send.</li><li><b>Documents:</b> passport data page, passport photograph, CV, certificates and other documents a specific opportunity requires.</li><li><b>Enquiries:</b> information you share by form, phone, WhatsApp or in person.</li><li><b>Technical data:</b> basic information such as browser type and pages visited, if analytics are enabled ${TBC('(confirm whether analytics will be used)')}.</li></ul>`],
 ['How we use your information',`<ul><li>To assess and process your application for the destination and service you select.</li><li>To match you with suitable opportunities and prepare your documents.</li><li>To contact you about your application, enquiry or appointment.</li><li>To meet legal, regulatory and record-keeping obligations.</li><li>To send updates about new opportunities, <b>only</b> if you opt in. You can opt out at any time.</li></ul><p>Our lawful bases are your consent, the steps needed to provide the service you request, our legal obligations, and our legitimate interest in running a safe and well-managed consultancy.</p>`],
 ['Your documents',`<p>Documents you upload are stored privately with restricted access. They are never published on our website. Only staff who need them to process your application can see them.</p>`],
 ['Who we share information with',`<p>We share personal information only where needed to deliver the service you asked for:</p><ul><li>Prospective employers and recruitment partners for the opportunity you apply for.</li><li>Embassies, immigration authorities and visa processing centres.</li><li>Service providers that help us operate, such as secure hosting, email and messaging, under appropriate confidentiality terms.</li><li>Authorities where the law requires it.</li></ul><p>We do not sell your personal information.</p>`],
 ['International transfers',`<p>Because our services involve working abroad, your information may be shared with employers and authorities outside Nigeria. Where this happens we take steps required by the Nigeria Data Protection Act 2023 to make sure your information is adequately protected, and we transfer only what the application requires.</p>`],
 ['How long we keep it',`<p>We keep personal information only as long as needed for the purpose it was collected for:</p><ul><li>Application records and documents: ${TBC('up to 24 months after your application closes')}.</li><li>Enquiries that do not become applications: ${TBC('up to 12 months')}.</li><li>Financial records: as long as tax and accounting law requires.</li></ul><p>After this, information is securely deleted or anonymised.</p>`],
 ['How we protect it',`<p>We use reasonable technical and organisational measures to protect your information, including restricted access, secure storage and staff confidentiality. No system is completely secure, so please contact us immediately if you believe your information has been put at risk.</p>`],
 ['Your rights',`<p>Under the Nigeria Data Protection Act 2023 you may:</p><ul><li>Ask for a copy of the personal information we hold about you.</li><li>Ask us to correct information that is wrong or incomplete.</li><li>Ask us to delete your information, where we no longer need it.</li><li>Object to, or ask us to restrict, certain processing.</li><li>Withdraw consent at any time, without affecting processing already carried out.</li><li>Complain to the Nigeria Data Protection Commission if you are unhappy with how we handle your information.</li></ul><p>To use any of these rights, contact us using the details below. We will respond within ${TBC('30 days')}.</p>`],
 ['Age requirement',`<p>Our services are for adults. Applicants must be at least 18 years old, and we do not knowingly collect information from children.</p>`],
 ['Changes to this policy',`<p>We may update this policy from time to time. The latest version will always be on this page with its "last updated" date.</p>`],
 ['Contact us',`<p><b>Universal Destination Consulting</b><br>Suite B0143/44, Kuje Ultra Modern Shopping Mall, Kuje, Abuja, Nigeria<br>Phone / WhatsApp: +234 813 299 9350<br>Email: ${TBC('company email to be confirmed')}</p>`]
]);
P.terms=()=>legal('terms','Terms & Conditions','The terms that apply when you use our website or engage Universal Destination Consulting for recruitment, visa, document or travel services.',[
 ['About these terms',`<p>These terms apply to your use of this website and to any service you request from Universal Destination Consulting ("we", "us"). By using the website or our services, you agree to them. Individual services may also have a written agreement; if there is a conflict, the written agreement applies.</p>`],
 ['Our services',`<p>We provide consulting and support for international employment, recruitment, visa and immigration applications, freelance visas, document preparation and travel arrangements, for the destinations listed on this website.</p>`],
 ['No guarantee of outcome',`<p>Employment decisions are made by employers. Visa and immigration decisions are made by the relevant authorities. We prepare and guide your application carefully, but <b>we cannot guarantee</b> a job offer, a visa, a particular salary or a specific processing time. Timelines shown on this website are estimates based on current information.</p>`],
 ['Eligibility',`<p>You must be at least 18 years old and legally able to enter into an agreement. Some opportunities have additional requirements such as age range, experience, nationality or medical fitness. These are shown before you apply and confirmed at consultation.</p>`],
 ['Your responsibilities',`<ul><li>Provide information and documents that are accurate, complete and genuine.</li><li>Tell us promptly if any of your details change.</li><li>Attend appointments, interviews and medical tests that your application requires.</li><li>Follow the laws and visa conditions of your destination country.</li></ul><p>Providing false information or documents may lead us to stop your application without refund, and may be reported to the relevant authorities.</p>`],
 ['Fees and payment',`<ul><li>Fees depend on the service and destination and are confirmed in writing before you commit.</li><li>Payment terms, including any deposit and when the balance is due, are set out in your written agreement ${TBC('(confirm standard deposit and balance terms)')}.</li><li>We issue a written confirmation for every payment.</li><li>Fees do not include costs charged by third parties, such as embassy fees, medical tests or document translation, unless your agreement says so.</li></ul>`],
 ['Refunds and cancellations',`<p>${TBC('Refund and cancellation terms to be confirmed by the company')}. They will explain what is refundable if you cancel, if an application is refused, or if an opportunity is withdrawn by an employer, and they will be included in your written agreement.</p>`],
 ['Third parties',`<p>Employers, recruitment partners, airlines, embassies and authorities are independent of us. We are not responsible for their decisions, delays or changes to their requirements, but we will keep you informed and help where we can.</p>`],
 ['Using this website',`<ul><li>Information on this website is for general guidance and may change. Always confirm details with our team before acting on them.</li><li>Listings and requirements come from company materials and are reviewed before publication.</li><li>You may not copy, misuse or interfere with the website or its content.</li></ul>`],
 ['Limitation of liability',`<p>To the extent the law allows, we are not liable for losses caused by decisions of employers or authorities, by information you provided that was inaccurate, or by events outside our reasonable control. Nothing in these terms limits liability that cannot be limited by law.</p>`],
 ['Complaints',`<p>If you are unhappy with our service, contact us by phone, WhatsApp or at our office. We will acknowledge your complaint and aim to resolve it within ${TBC('14 days')}.</p>`],
 ['Governing law',`<p>These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of the Federal Capital Territory, Abuja have jurisdiction.</p>`],
 ['Changes and contact',`<p>We may update these terms from time to time; the current version is always on this page. For questions, contact us at Suite B0143/44, Kuje Ultra Modern Shopping Mall, Kuje, Abuja, or on +234 813 299 9350.</p>`]
]);

P.notfound=()=>`${phero({cr:[['Home','home'],['Not found']],eb:'404',h:'This page has <em>departed.</em>',p:'The page you were looking for isn\'t available.',x:'<a class="btn btn--primary" style="margin-top:32px" href="#home">Back to home</a>'})}`;

/* ---------- APPLICATION FORM (frontend only) ----------
   Six grouped steps, inline + summary validation, document previews,
   review with edit links, declaration, and a confirmation ticket.
   Nothing is sent anywhere: submission is simulated for design review. */
const STEPS=[['Your choice','Destination and opportunity'],['About you','Name and residence'],['Contact','How we reach you'],['Experience','Your background'],['Documents','Secure uploads'],['Review','Check and declare']];
const COUNTRIES=['Nigeria','Ghana','Ethiopia','Côte d\'Ivoire (Ivory Coast)','Cameroon','Benin','Togo','Kenya','Senegal','Other'];
const DIAL=[['+234','Nigeria'],['+233','Ghana'],['+251','Ethiopia'],['+225','Côte d\'Ivoire'],['+237','Cameroon'],['+229','Benin'],['+228','Togo'],['+254','Kenya'],['+221','Senegal']];
const YEARS=['None yet','Under 1 year','1–2 years','3–5 years','6+ years'];
const DOCS=[['passport','Passport data page','The page with your photo and details',1],['photo','Passport photograph','Recent, plain light background',1],['cv','CV','Your most recent CV',1],['certs','Certificates','Education or trade certificates, if relevant',0]];
let A;const resetApp=()=>{A={step:0,f:{country:'Nigeria',dial:'+234',waSame:'1',contact:'WhatsApp'},files:{},done:-1}};resetApp();
const choiceOpts=d=>{const js=JOBS.filter(j=>j.d===d);return (js.length?`<optgroup label="Listed opportunities${d?' in '+dest(d).n:''}">${js.map(j=>`<option value="job-${j.id}">${j.t}</option>`).join('')}</optgroup>`:'')+`<optgroup label="Services">${SERV.map(s=>`<option value="${s.s}">${s.n}</option>`).join('')}</optgroup>`};
const choiceLabel=v=>{if(!v)return'';if(v.startsWith('job-')){const j=job(v.slice(4));return j?j.t:''}const s=serv(v);return s?s.n:''};
const reqFor=v=>{if(v&&v.startsWith('job-')){const j=job(v.slice(4));if(j)return j.req}return['Valid international passport','Passport photograph','CV','Further requirements confirmed at consultation']};

P.apply=(pre)=>{resetApp();
 if(pre&&pre.startsWith('job-')){const j=job(pre.slice(4));if(j){A.f.dest=j.d;A.f.choice='job-'+j.id}}
 else if(pre&&dest(pre))A.f.dest=pre;
 return `<section class="ap-hero"><div class="container">${crumbs([['Home','home'],['Online Application']])}
 <div class="ap-hero__grid"><div><span class="eyebrow">Online application</span><h1>Apply in six <em>guided steps.</em></h1></div>
 <ul class="ap-hero__notes"><li><b>About 10 minutes</b>to complete</li><li><b>No account</b>needed to apply</li><li><b>Edit anything</b>before you submit</li></ul></div></div></section>
<section class="section ap"><div class="container ap__grid"><aside class="ap-side" id="apside"></aside><div id="appcard" tabindex="-1"></div></div></section>`};

const F=(id,label,o={})=>{const v=esc(A.f[id]??'');const req=o.opt?'<span class="opt">Optional</span>':'<span class="req" aria-hidden="true">*</span>';const hid=o.hint?` aria-describedby="${id}-h"`:'';
 let inp;
 if(o.sel)inp=`<select class="select" id="${id}" name="${id}"${o.opt?'':' required'}${hid}><option value="">${o.ph||'Select…'}</option>${o.sel.map(x=>`<option${A.f[id]===x?' selected':''}>${esc(x)}</option>`).join('')}</select>`;
 else if(o.area)inp=`<textarea class="textarea" id="${id}" name="${id}" maxlength="${o.max}" rows="${o.rows||5}"${o.opt?'':' required'}${hid} placeholder="${o.ph||''}">${v}</textarea><span class="ap-count" data-for="${id}">${(A.f[id]||'').length} / ${o.max}</span>`;
 else inp=`<input class="input" id="${id}" name="${id}" type="${o.type||'text'}" value="${v}"${o.ac?` autocomplete="${o.ac}"`:''}${o.im?` inputmode="${o.im}"`:''}${o.ph?` placeholder="${o.ph}"`:''}${o.opt?'':' required'}${hid}>`;
 return `<div class="field${o.cls?' '+o.cls:''}" data-f="${id}"${o.opt?' data-opt':''}><label class="label" for="${id}">${label} ${req}</label>${inp}${o.hint?`<span class="hint" id="${id}-h">${o.hint}</span>`:''}<span class="error-msg" id="${id}-e" role="alert" hidden></span></div>`};
const group=(t,d,body)=>`<fieldset class="ap-group"><legend><span>${t}</span>${d?`<small>${d}</small>`:''}</legend>${body}</fieldset>`;

function stepHTML(st){
 const f=A.f;
 if(st===0)return group('Preferred destination','Choose the country you want to work in.',`<div class="ap-dest" role="radiogroup" aria-label="Preferred destination" data-f="dest">${DEST.map(d=>`<label class="ap-chip"><input type="radio" name="dest" value="${d.s}"${f.dest===d.s?' checked':''}>${flag(d.s)}<span>${d.n}</span></label>`).join('')}<span class="error-msg" id="dest-e" role="alert" hidden></span></div>`)
  +group('Preferred service or job category','Choose a listed opportunity, or the service you need.',`<div class="field" data-f="choice"><label class="label" for="choice">Service or opportunity <span class="req" aria-hidden="true">*</span></label><select class="select" id="choice" name="choice" required>${f.dest?'':'<option value="">Select a destination first</option>'}${f.dest?'<option value="">Select…</option>'+choiceOpts(f.dest):''}</select><span class="error-msg" id="choice-e" role="alert" hidden></span></div>
  <div class="ap-req" id="apreq">${reqPanel()}</div>`);
 if(st===1)return group('Your details','Enter your name exactly as it appears on your passport.',F('name','Full name',{ac:'name',ph:'e.g. Adaeze Grace Okafor',hint:'First name, middle name (if any) and surname.'})
  +`<div class="two">${F('dob','Date of birth',{type:'date',hint:'You must be 18 or older.'})}${F('nat','Nationality',{sel:COUNTRIES})}</div>`)
  +group('Where you live',null,`<div class="two">${F('country','Country of residence',{sel:COUNTRIES})}${F('city','City or town',{ac:'address-level2'})}</div>`);
 if(st===2)return group('Contact details','We use these only to send your confirmation and updates about your application.',F('email','Email address',{type:'email',ac:'email',im:'email',ph:'name@example.com'})
  +`<div class="field" data-f="phone"><label class="label" for="phone">Phone number <span class="req" aria-hidden="true">*</span></label><div class="ap-phone"><select class="select" id="dial" name="dial" aria-label="Country code">${DIAL.map(d=>`<option value="${d[0]}"${f.dial===d[0]?' selected':''}>${d[0]} ${d[1]}</option>`).join('')}</select><input class="input" id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="813 000 0000" value="${esc(f.phone||'')}" required aria-describedby="phone-h"></div><span class="hint" id="phone-h">Without the leading 0.</span><span class="error-msg" id="phone-e" role="alert" hidden></span></div>
  <label class="check ap-same"><input type="checkbox" id="waSame"${f.waSame?' checked':''}> This number is also on WhatsApp</label>
  <div id="waWrap"${f.waSame?' hidden':''}>${F('wa','WhatsApp number',{type:'tel',im:'tel',opt:1,ph:'+234 813 000 0000'})}</div>`)
  +group('Preferred way to contact you',null,`<div class="ap-pills" role="radiogroup" aria-label="Preferred contact method">${['WhatsApp','Phone call','Email'].map(x=>`<label class="ap-pill"><input type="radio" name="contact" value="${x}"${f.contact===x?' checked':''}><span>${x}</span></label>`).join('')}</div>`);
 if(st===3)return group('Work experience','Tell us about the experience relevant to your chosen opportunity.',F('occ','Current or most recent occupation',{ph:'e.g. Hotel housekeeper'})
  +`<div class="field" data-f="yrs"><span class="label" id="yrs-l">Years of relevant experience <span class="req" aria-hidden="true">*</span></span><div class="ap-pills" role="radiogroup" aria-labelledby="yrs-l">${YEARS.map(x=>`<label class="ap-pill"><input type="radio" name="yrs" value="${x}"${f.yrs===x?' checked':''}><span>${x}</span></label>`).join('')}</div><span class="error-msg" id="yrs-e" role="alert" hidden></span></div>`
  +F('exp','Relevant experience',{area:1,max:800,ph:'Where you have worked, your main duties and any skills or training relevant to this opportunity.',hint:'At least 30 characters. Plain sentences are fine.'}))
  +group('Anything else?',null,F('msg','Additional message',{area:1,max:500,rows:4,opt:1,ph:'Questions, availability or anything you would like our team to know.'}));
 if(st===4)return group('Supporting documents','PDF, JPG or PNG, up to 5 MB each. Documents are handled privately and never published.',`<div class="ap-docs">${DOCS.map(docBox).join('')}</div>`)
  +`<div class="notice">Make sure every page is clear and readable, with all four corners visible.</div>`;
 if(st===5){const d=dest(f.dest);const sec=(t,s,rows)=>`<section><header><h3>${t}</h3><button type="button" class="ap-edit" data-go="${s}">Edit<span class="sr-only"> ${t}</span></button></header><dl>${rows.map(r=>`<div><dt>${r[0]}</dt><dd>${esc(r[1]||'—')}</dd></div>`).join('')}</dl></section>`;
  return `<div class="ap-review">${sec('Your choice',0,[['Destination',d?d.n:''],['Opportunity',choiceLabel(f.choice)]])}${sec('About you',1,[['Full name',f.name],['Date of birth',f.dob],['Nationality',f.nat],['Residence',[f.city,f.country].filter(Boolean).join(', ')]])}${sec('Contact',2,[['Email',f.email],['Phone',f.dial+' '+(f.phone||'')],['WhatsApp',f.waSame?'Same as phone':f.wa],['Preferred contact',f.contact]])}${sec('Experience',3,[['Occupation',f.occ],['Experience',f.yrs],['Summary',f.exp],['Message',f.msg]])}${sec('Documents',4,DOCS.map(x=>[x[1],A.files[x[0]]?A.files[x[0]].name:(x[3]?'':'Not provided')]))}</div>`
  +group('Declaration and consent',null,`<div class="ap-consent" data-f="consent"><label class="check"><input type="checkbox" id="c1"${f.c1?' checked':''}> <span><b>Declaration.</b> I confirm that the information and documents I have provided are accurate, genuine and my own.</span></label><label class="check"><input type="checkbox" id="c2"${f.c2?' checked':''}> <span><b>Consent.</b> I agree to Universal Destination Consulting using my information to process this application, as described in the <a class="link" href="#privacy" target="_blank">Privacy Policy</a>.</span></label><label class="check"><input type="checkbox" id="c3"${f.c3?' checked':''}> <span>Send me updates about new opportunities by WhatsApp. <span class="opt">Optional</span></span></label><span class="error-msg" id="consent-e" role="alert" hidden></span></div>
  <p class="caption" style="margin-top:16px">Submitting an application does not guarantee employment or a visa. Decisions rest with employers and immigration authorities.</p>`)}
}
function reqPanel(){const v=A.f.choice;const r=reqFor(v);return `<p class="ap-req__t">${v?`What you'll need for <b>${esc(choiceLabel(v))}</b>`:'What you will usually need'}</p><ul>${r.map(x=>`<li>${x}</li>`).join('')}</ul>`}
function docBox(x){const f=A.files[x[0]];return `<div class="ap-doc${f?' has-file':''}" data-doc="${x[0]}"${x[3]?'':' data-opt'}>
 <div class="ap-doc__head"><span class="label">${x[1]} ${x[3]?'<span class="req" aria-hidden="true">*</span>':'<span class="opt">Optional</span>'}</span><span class="hint">${x[2]}</span></div>
 ${f?`<div class="ap-file">${f.thumb?`<img src="${f.thumb}" alt="">`:`<span class="ap-file__ext">${esc(f.ext)}</span>`}<div><b>${esc(f.name)}</b><small>${f.size} · Ready</small></div><button type="button" class="ap-edit" data-rm="${x[0]}">Remove<span class="sr-only"> ${x[1]}</span></button></div>`
 :`<label class="upload"><input type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" data-up="${x[0]}" aria-describedby="${x[0]}-e"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--royal-600)" stroke-width="1.5" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/></svg><span><strong>Choose a file</strong> or drag it here</span><span class="hint">PDF, JPG or PNG · up to 5 MB</span></label>`}
 <span class="error-msg" id="${x[0]}-e" role="alert" hidden></span></div>`}

function renderSide(){const s=$('#apside');if(!s)return;const st=A.step;
 s.innerHTML=`<div class="ap-bar" aria-hidden="true"><span style="width:${(st+1)/STEPS.length*100}%"></span></div><p class="ap-side__t">Step ${st+1} of ${STEPS.length}</p>
 <ol class="ap-steps">${STEPS.map((x,i)=>`<li class="${i<st?'is-done':i===st?'is-current':''}"${i===st?' aria-current="step"':''}>${i<=A.done+1&&i!==st?`<button type="button" data-go="${i}">`:'<span class="ap-steps__w">'}<i>${i<st?'✓':i+1}</i><span><b>${x[0]}</b><small>${x[1]}</small></span>${i<=A.done+1&&i!==st?'</button>':'</span>'}</li>`).join('')}</ol>
 <div class="ap-help"><p>Need help with the form?</p><a href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I need help with my online application.')}" target="_blank" rel="noopener">Chat on WhatsApp ${ARROW}</a><a href="tel:+2348132999350">+234 813 299 9350</a></div>`}
function renderApp(focus){const c=$('#appcard');if(!c)return;const st=A.step;
 c.innerHTML=`<div class="ap-card"><div class="ap-card__head"><span class="ap-card__n">${String(st+1).padStart(2,'0')}</span><div><h2>${STEPS[st][0]}</h2><p>${STEPS[st][1]}</p></div></div>
 <div class="ap-summary" id="apsum" role="alert" tabindex="-1" hidden></div>
 <form id="apform" novalidate>${stepHTML(st)}
 <div class="ap-nav">${st>0?`<button type="button" class="btn btn--outline" id="back">← Back</button>`:'<span></span>'}<button type="submit" class="btn btn--primary btn--lg" id="next">${st===STEPS.length-1?'Submit application':'Continue'} ${ARROW}</button></div></form>
 <p class="ap-save">Your answers stay on this page while you complete the form.</p></div>`;
 const ch=$('#choice');if(ch&&A.f.choice)ch.value=A.f.choice;
 renderSide();if(focus){c.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});c.focus({preventScroll:true})}}

/* Validation */
const RULES={name:v=>!v?'Enter your full name as shown on your passport.':v.trim().split(/\s+/).length<2?'Enter at least your first name and surname.':'',
 dob:v=>{if(!v)return'Enter your date of birth.';const a=(Date.now()-new Date(v+'T00:00'))/31557600000;return a<18?'You must be at least 18 years old to apply.':a>80?'Check the year of your date of birth.':''},
 nat:v=>v?'':'Select your nationality.',country:v=>v?'':'Select your country of residence.',city:v=>v?'':'Enter your city or town.',
 email:v=>!v?'Enter your email address.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'Enter an email address in the correct format, like name@example.com.',
 phone:v=>{const d=v.replace(/\D/g,'').replace(/^0/,'');return!v?'Enter your phone number.':d.length<7||d.length>12?'Enter a valid phone number, without the country code.':''},
 wa:v=>v&&v.replace(/\D/g,'').length<10?'Enter a valid WhatsApp number, including the country code.':'',
 occ:v=>v?'':'Enter your current or most recent occupation.',exp:v=>!v?'Describe your relevant experience.':v.length<30?`Add a little more detail (at least 30 characters, ${30-v.length} to go).`:'',msg:()=>''};
const setErr=(id,m)=>{const e=$('#'+id+'-e');if(!e)return;const fl=e.closest('.field,.ap-doc,.ap-dest,.ap-consent');e.textContent=m;e.hidden=!m;if(fl)fl.classList.toggle('is-invalid',!!m);const i=$('#'+id);if(i)m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid')};
function collect(){const fm=$('#apform');if(!fm)return;$$('input:not([type=file]):not([type=radio]):not([type=checkbox]),select,textarea',fm).forEach(i=>A.f[i.name||i.id]=i.value.trim());$$('input[type=radio]:checked',fm).forEach(i=>A.f[i.name]=i.value);['waSame','c1','c2','c3'].forEach(k=>{const i=$('#'+k);if(i)A.f[k]=i.checked?'1':''})}
function validate(){collect();const st=A.step,f=A.f,errs=[];const chk=(id,m,label)=>{setErr(id,m);if(m)errs.push([id,label||m])};
 if(st===0){chk('dest',f.dest?'':'Select your preferred destination.');chk('choice',f.choice?'':'Select a service or opportunity.')}
 if(st===1)['name','dob','nat','country','city'].forEach(k=>chk(k,RULES[k](f[k]||'')));
 if(st===2){chk('email',RULES.email(f.email||''));chk('phone',RULES.phone(f.phone||''));if(!f.waSame)chk('wa',RULES.wa(f.wa||''))}
 if(st===3){chk('occ',RULES.occ(f.occ||''));chk('yrs',f.yrs?'':'Select your years of relevant experience.');chk('exp',RULES.exp(f.exp||''))}
 if(st===4)DOCS.forEach(x=>{if(x[3])chk(x[0],A.files[x[0]]?'':`Upload your ${x[0]==='cv'?'CV':x[1].toLowerCase()}.`)});
 if(st===5)chk('consent',f.c1&&f.c2?'':'Tick the declaration and consent boxes to submit.');
 const sum=$('#apsum');if(errs.length){sum.innerHTML=`<p><b>There ${errs.length>1?`are ${errs.length} things`:'is 1 thing'} to fix before you continue</b></p><ul>${errs.map(e=>`<li><button type="button" data-fix="${e[0]}">${e[1]}</button></li>`).join('')}</ul>`;sum.hidden=false;sum.focus()}else sum.hidden=true;
 return !errs.length}

function bindApp(){const c=$('#appcard');if(!c)return;renderApp();
 c.addEventListener('submit',e=>{e.preventDefault();if(!validate())return;A.done=Math.max(A.done,A.step);if(A.step===STEPS.length-1)return submitApp();A.step++;renderApp(true)});
 c.addEventListener('click',e=>{const t=e.target;
  if(t.closest('#back')){collect();A.step--;renderApp(true)}
  const fx=t.closest('[data-fix]');if(fx){const el=$('#'+fx.dataset.fix)||$(`[data-f="${fx.dataset.fix}"] input`)||$(`[data-doc="${fx.dataset.fix}"] input`)||$('#c1');if(el){el.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});el.focus({preventScroll:true})}}
  const rm=t.closest('[data-rm]');if(rm){const k=rm.dataset.rm;if(A.files[k]&&A.files[k].thumb)URL.revokeObjectURL(A.files[k].thumb);delete A.files[k];collect();renderApp()}
  const go=t.closest('#appcard [data-go]');if(go){collect();A.step=+go.dataset.go;renderApp(true)}});
 $('#apside').addEventListener('click',e=>{const go=e.target.closest('[data-go]');if(go){collect();A.step=+go.dataset.go;renderApp(true)}});
 c.addEventListener('change',e=>{const t=e.target;
  if(t.name==='dest'){A.f.dest=t.value;A.f.choice='';const ch=$('#choice');ch.innerHTML='<option value="">Select…</option>'+choiceOpts(t.value);$('#apreq').innerHTML=reqPanel();setErr('dest','')}
  if(t.id==='choice'){A.f.choice=t.value;$('#apreq').innerHTML=reqPanel();setErr('choice','')}
  if(t.id==='waSame'){A.f.waSame=t.checked?'1':'';$('#waWrap').hidden=t.checked}
  if(t.name==='yrs')setErr('yrs','');
  if(t.id==='c1'||t.id==='c2'){if($('#c1').checked&&$('#c2').checked)setErr('consent','')}
  const u=t.closest('[data-up]');if(u){const k=u.dataset.up,f=u.files[0];if(!f)return;const ext=(f.name.split('.').pop()||'').toLowerCase();
   if(!['pdf','jpg','jpeg','png'].includes(ext))return setErr(k,'This file type is not accepted. Upload a PDF, JPG or PNG.');
   if(f.size>5*1024*1024)return setErr(k,`This file is ${(f.size/1048576).toFixed(1)} MB. Upload a file of 5 MB or less.`);
   A.files[k]={name:f.name,ext:ext.toUpperCase(),size:f.size<1048576?Math.max(1,Math.round(f.size/1024))+' KB':(f.size/1048576).toFixed(1)+' MB',thumb:/^(jpg|jpeg|png)$/.test(ext)?URL.createObjectURL(f):''};collect();renderApp();const nb=$(`[data-doc="${k}"] .ap-edit`);if(nb)nb.focus()}});
 c.addEventListener('input',e=>{const t=e.target;const cnt=$(`.ap-count[data-for="${t.id}"]`);if(cnt)cnt.textContent=`${t.value.length} / ${t.maxLength}`;
  const fl=t.closest('.field');if(fl&&fl.classList.contains('is-invalid')&&RULES[t.id]&&!RULES[t.id](t.value.trim()))setErr(t.id,'')});
 c.addEventListener('focusout',e=>{const t=e.target;if(RULES[t.id]&&t.value.trim())setErr(t.id,RULES[t.id](t.value.trim()))});
 c.addEventListener('dragover',e=>{const u=e.target.closest('.upload');if(u){e.preventDefault();u.classList.add('is-drag')}});
 c.addEventListener('dragleave',e=>{const u=e.target.closest('.upload');if(u)u.classList.remove('is-drag')});
 c.addEventListener('drop',e=>{const u=e.target.closest('.upload');if(!u)return;e.preventDefault();const i=$('input',u);i.files=e.dataTransfer.files;i.dispatchEvent(new Event('change',{bubbles:true}))});
}
function submitApp(){const b=$('#next');b.classList.add('is-loading');b.disabled=true;
 setTimeout(()=>{const n=new Date(),ref='UDC-'+String(n.getFullYear()).slice(2)+String(n.getMonth()+1).padStart(2,'0')+'-'+String(Math.floor(1000+Math.random()*9000));const f=A.f,d=dest(f.dest),first=(f.name||'').split(/\s+/)[0];
  const date=n.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  $('#apside').innerHTML=`<div class="ap-bar" aria-hidden="true"><span style="width:100%"></span></div><p class="ap-side__t">Complete</p><ol class="ap-steps">${STEPS.map(x=>`<li class="is-done"><span class="ap-steps__w"><i>✓</i><span><b>${x[0]}</b><small>${x[1]}</small></span></span></li>`).join('')}</ol>`;
  $('#appcard').innerHTML=`<div class="ap-done">
   <svg class="ap-done__check" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path d="M19 33l9 9 17-19"/></svg>
   <span class="eyebrow">Application submitted</span><h2>Thank you, ${esc(first)}. <em>Your application is in.</em></h2>
   <p class="lead">Keep your reference number. You will need it whenever you contact our team about this application.</p>
   <div class="ap-ticket"><div class="ap-ticket__main"><p class="ap-ticket__t">Application reference</p><p class="ap-ticket__ref" id="apref">${ref}</p>
    <dl><div><dt>Applicant</dt><dd>${esc(f.name)}</dd></div><div><dt>Destination</dt><dd>${d.n}</dd></div><div><dt>Opportunity</dt><dd>${esc(choiceLabel(f.choice))}</dd></div><div><dt>Submitted</dt><dd>${date}</dd></div></dl></div>
    <div class="ap-ticket__stub"><b>${d.c}</b><span>ABV → ${d.c}</span></div></div>
   <div class="cluster" style="margin-top:20px"><button type="button" class="btn btn--secondary" id="copyref">Copy reference</button><a class="btn btn--outline" href="https://wa.me/2348132999350?text=${encodeURIComponent('Hello, I have submitted an application. My reference is '+ref+'.')}" target="_blank" rel="noopener">Share on WhatsApp</a><span class="caption" id="copymsg" aria-live="polite"></span></div>
   <h3 class="ap-done__h">What happens next</h3>
   <ol class="ap-next"><li><b>Confirmation</b><span>A confirmation is sent to ${esc(f.email)}.</span></li><li><b>Review</b><span>Our team reviews your application and documents.</span></li><li><b>Contact</b><span>We contact you by ${esc(f.contact==='Phone call'?'phone':f.contact==='Email'?'email':'WhatsApp')} with the next steps and any fees, before you commit.</span></li></ol>
   <div class="notice notice--warning" style="margin-top:28px">Design preview: this form is not connected yet, so nothing was sent or stored.</div>
   <div class="cluster" style="margin-top:28px"><a class="btn btn--primary" href="#home">Back to home</a><a class="link-arrow" href="#careers">Browse more opportunities ${ARROW}</a></div></div>`;
  $('#copyref').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(ref);$('#copymsg').textContent='Reference copied.'}catch(e){$('#copymsg').textContent='Copy not available here. Please write it down.'}});
  Object.values(A.files).forEach(x=>{if(x.thumb)URL.revokeObjectURL(x.thumb)});resetApp();
  $('#appcard').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})},1100)}

/* ---------- PAGE BEHAVIOURS ---------- */
let timer=null,io=null;
function afterRender(page){
 clearInterval(timer);if(io)io.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');if(e.target.classList.contains('reveal-steps'))e.target.style.setProperty('--progress',1);io.unobserve(e.target)}}),{threshold:.12});
 $$('#app .reveal,#app .reveal-steps,#app .reveal-img').forEach(el=>io.observe(el));
 if(page==='home'){
  const prev=$('#bprev'),list=$('#blist');const show=i=>{const d=DEST[i];const facts=[d.contract&&`<span><small>Contract</small>${d.contract}</span>`,d.proc&&`<span><small>Processing</small>${d.proc}</span>`].filter(Boolean).join('');
   prev.innerHTML=`<figure class="bp ${d.photo?'bp--photo':''}">${d.photo?`<img src="${d.photo}" alt="">`:scene(d.k,d.t)}<figcaption class="bp__cap"><span class="media__tag">${d.c} · ${d.xy}</span><b>${d.n}</b><span class="bp__intro">${d.i}</span>${facts?`<span class="bp__facts">${facts}</span>`:''}</figcaption></figure>`;$$('.dep-row',list).forEach(a=>a.classList.toggle('is-on',+a.dataset.i===i))};
  const panel=$('#svcpanel'),sl=$('#svclist');const svc=i=>{const x=SERV[i];panel.innerHTML=`<span class="h-svc__n">${String(i+1).padStart(2,'0')}<small>/08</small></span><h3>${x.n}</h3><p>${x.d}</p><ul class="ticks">${x.inc.slice(0,3).map(t=>`<li>${t}</li>`).join('')}</ul><a class="link-arrow" href="#service-${x.s}">Explore this service ${ARROW}</a>`;$$('a',sl).forEach(a=>a.classList.toggle('is-on',+a.dataset.i===i))};
  const sp=e=>{const a=e.target.closest('a[data-i]');if(a)svc(+a.dataset.i)};sl.addEventListener('mouseover',sp);sl.addEventListener('focusin',sp);svc(0);
  const pick=e=>{const a=e.target.closest('.dep-row');if(a)show(+a.dataset.i)};list.addEventListener('mouseover',pick);list.addEventListener('focusin',pick);show(0);
  const ff=$('#finderForm');const opts=(a,ph)=>`<option value="">${ph}</option>`+a.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('');
  const field=(id,label,icon,html)=>`<label class="hc-field" for="${id}"><span class="hc-field__l">${label}</span><span class="hc-field__c"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${html}</span></label>`;
  const IP='<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',IC='<path d="M4 8h16v11H4zM9 8V5h6v3"/>',IS='<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>';
  const jd=[...new Set(JOBS.map(x=>x.d))].map(k=>[k,dest(k).n]),cats=[...new Set(JOBS.map(x=>x.cat))].map(c=>[c,c]);
  const VIS=[['Freelance Visa','Freelance visa'],['Direct Employment','Employment / resident visa'],['Work Programme','Work programme']];
  const T={jobs:()=>field('fq','Keyword',IS,'<input id="fq" placeholder="e.g. housekeeping, waiter">')+field('fd','Destination',IP,`<select id="fd">${opts(jd,'Anywhere')}</select>`)+field('fc','Category',IC,`<select id="fc">${opts(cats,'All categories')}</select>`),
   visas:()=>field('fd','Destination',IP,`<select id="fd">${opts([...new Set(JOBS.filter(x=>VIS.some(v=>v[0]===x.cat)).map(x=>x.d))].map(k=>[k,dest(k).n]),'Any country')}</select>`)+field('fc','Visa type',IC,`<select id="fc">${opts(VIS,'All visa types')}</select>`),
   destinations:()=>field('fd','Country',IP,`<select id="fd" required>${opts(DEST.map(d=>[d.s,d.n]),'Choose a destination')}</select>`)+field('fr','Region',IC,`<select id="fr">${opts([['Gulf','Gulf'],['Europe','Europe & Eurasia']],'All regions')}</select>`),
   services:()=>field('fs','Service',IC,`<select id="fs" required>${opts(SERV.map(x=>[x.s,x.n]),'Choose a service')}</select>`)+field('fd','Destination',IP,`<select id="fd">${opts(DEST.map(d=>[d.s,d.n]),'Not sure yet')}</select>`)};
  let tab='jobs';const draw=()=>{ff.dataset.t=tab;ff.innerHTML=T[tab]()+`<button class="btn btn--primary hc-go" type="submit">${tab==='destinations'||tab==='services'?'Explore':'Search'} <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></button>`;
   const fr=$('#fr');if(fr)fr.addEventListener('change',()=>{const v=fr.value;$('#fd').innerHTML=opts(DEST.filter(d=>!v||(v==='Gulf')===(d.r==='Gulf')).map(d=>[d.s,d.n]),'Choose a destination')})};
  $$('.hc-tab').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.t;$$('.hc-tab').forEach(x=>x.setAttribute('aria-selected',x===b));draw()}));
  ff.addEventListener('submit',e=>{e.preventDefault();const v=id=>($('#'+id)||{}).value||'';
   if(tab==='destinations'){if(!v('fd')){$('#fd').focus();$('#fd').closest('.hc-field').classList.add('is-invalid');return}location.hash='destination-'+v('fd');return}
   if(tab==='services'){if(!v('fs')){$('#fs').focus();$('#fs').closest('.hc-field').classList.add('is-invalid');return}location.hash='service-'+v('fs');return}
   window.__jobFilter={q:v('fq'),d:v('fd'),c:v('fc')};location.hash='careers'});
  ff.addEventListener('change',e=>{const f=e.target.closest('.hc-field');if(f)f.classList.remove('is-invalid')});
  draw();
 }
 if(page==='privacy'||page==='terms'){$$('[data-jump]').forEach(j=>j.addEventListener('click',()=>{const t=$('#'+j.dataset.jump);window.scrollTo({top:t.getBoundingClientRect().top+scrollY-90,behavior:reduce?'auto':'smooth'})}))}
 if(page==='services'){$$('[data-jump]').forEach(j=>j.addEventListener('click',()=>{const t=$('#'+j.dataset.jump);window.scrollTo({top:t.offsetTop-70,behavior:reduce?'auto':'smooth'})}))}
 if(page==='about'){const j=$('[data-jump]');j.addEventListener('click',e=>{e.preventDefault();const t=$('#'+j.dataset.jump);window.scrollTo({top:t.offsetTop-70,behavior:reduce?'auto':'smooth'})})}
 if(page==='destinations'){const grid=$('#dsGrid'),tiles=$$('.ds-tile',grid),q=$('#dsQ'),res=$('#dsRes'),emp=$('#dsEmpty');let f='All';
  const run=()=>{const t=q.value.trim().toLowerCase();let v=0;tiles.forEach(el=>{const ok=(f==='All'||el.dataset.r===f)&&(!t||el.dataset.name.includes(t));el.hidden=!ok;if(ok){el.dataset.p=v%4;el.dataset.q=v%2;v++}});res.textContent=`Showing ${v} of ${tiles.length} destinations`;emp.hidden=v>0};
  $('#dsTabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;f=b.dataset.f;$$('#dsTabs .tab').forEach(x=>x.setAttribute('aria-selected',x===b));run()});
  q.addEventListener('input',run);run();
  $$('.ds-wall [data-jump]').forEach(b=>b.addEventListener('click',()=>{const el=$('#'+b.dataset.jump);if(el.hidden){f='All';q.value='';$$('#dsTabs .tab').forEach((x,i)=>x.setAttribute('aria-selected',i===0));run()}window.scrollTo({top:el.getBoundingClientRect().top+scrollY-90,behavior:reduce?'auto':'smooth'});el.classList.add('is-flash');setTimeout(()=>el.classList.remove('is-flash'),1600)}))}
 if(page==='careers'){const st={q:'',r:'All',c:new Set(),d:'',s:'d'};const pf=window.__jobFilter;window.__jobFilter=null;if(pf){st.q=(pf.q||'').toLowerCase();st.d=pf.d||'';if(pf.c)st.c.add(pf.c);setTimeout(()=>{$('#jbQ').value=pf.q||'';$('#jbD').value=st.d;$$('[name=jbC]').forEach(x=>x.checked=st.c.has(x.value))})}const list=$('#jbList'),F=$('#jbF');
  const run=()=>{let r=JOBS.filter(j=>{const d=dest(j.d),hay=(j.t+' '+d.n+' '+d.city+' '+j.cat+' '+j.ty).toLowerCase();return(!st.q||hay.includes(st.q))&&(st.r==='All'||(st.r==='Gulf')===(d.r==='Gulf'))&&(!st.c.size||st.c.has(j.cat))&&(!st.d||j.d===st.d)});
   const k={d:j=>dest(j.d).n,r:j=>(dest(j.d).r==='Gulf'?'0':'1')+dest(j.d).n,c:j=>j.cat+dest(j.d).n}[st.s];r.sort((a,b)=>k(a).localeCompare(k(b)));
   list.innerHTML=r.map(jobRow).join('');$('#jbEmpty').hidden=r.length>0;$('#jbCount').innerHTML=`<b>${r.length}</b> of ${JOBS.length} opportunities`;
   const act=[st.q&&['q',`“${esc(st.q)}”`],st.r!=='All'&&['r',st.r==='Europe'?'Europe & Eurasia':'Gulf'],...[...st.c].map(c=>['c:'+c,c]),st.d&&['d',dest(st.d).n]].filter(Boolean);
   $('#jbActive').innerHTML=act.map(a=>`<button type="button" data-rm="${esc(a[0])}">${a[1]} <span aria-hidden="true">✕</span><span class="sr-only">Remove filter</span></button>`).join('');
   $('#jbFn').textContent=act.length?`(${act.length})`:'';$$('[data-qc]').forEach(b=>b.classList.toggle('is-on',st.c.has(b.dataset.qc)))};
  const sync=()=>{$('#jbQ').value=st.q;$$('[name=jbR]').forEach(x=>x.checked=x.value===st.r);$$('[name=jbC]').forEach(x=>x.checked=st.c.has(x.value));$('#jbD').value=st.d;run()};
  $('#jbQ').addEventListener('input',e=>{st.q=e.target.value.trim().toLowerCase();run()});
  F.addEventListener('change',e=>{const t=e.target;if(t.name==='jbR')st.r=t.value;if(t.name==='jbC')t.checked?st.c.add(t.value):st.c.delete(t.value);if(t.id==='jbD')st.d=t.value;run()});
  $('#jbS').addEventListener('change',e=>{st.s=e.target.value;run()});
  $('#jbReset').addEventListener('click',()=>{st.q='';st.r='All';st.c.clear();st.d='';sync()});
  $('#jbActive').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;const k=b.dataset.rm;if(k==='q')st.q='';else if(k==='r')st.r='All';else if(k==='d')st.d='';else st.c.delete(k.slice(2));sync()});
  $$('[data-qc]').forEach(b=>b.addEventListener('click',()=>{const c=b.dataset.qc;st.c.has(c)?st.c.delete(c):st.c.add(c);sync();$('.jb-browse').scrollIntoView({behavior:reduce?'auto':'smooth'})}));
  const openF=o=>{F.classList.toggle('is-open',o);$('#jbOpen').setAttribute('aria-expanded',o);document.documentElement.style.overflow=o?'hidden':''};
  $('#jbOpen').addEventListener('click',()=>openF(true));$('#jbClose').addEventListener('click',()=>openF(false));$('#jbShow').addEventListener('click',()=>openF(false));
  run()}
 if(page==='apply')bindApp();
 if(page==='contact'){const fm=$('#cform');
  $$('[data-jump]').forEach(j=>j.addEventListener('click',e=>{e.preventDefault();const t=$('#'+j.dataset.jump);window.scrollTo({top:t.offsetTop-70,behavior:reduce?'auto':'smooth'})}));
  $('#copyAddr').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(ADDR);$('#copyAddrMsg').textContent='Address copied.'}catch(e){$('#copyAddrMsg').textContent='Copy not available here.'}});
  $('#cs').addEventListener('change',e=>{$('#refWrap').hidden=e.target.value!=='An application I have submitted'});
  $('#cm').addEventListener('input',e=>{$('.ap-count[data-for="cm"]').textContent=`${e.target.value.length} / 800`});
  const R={cn:v=>v.trim().split(/\s+/).filter(Boolean).length<2?'Enter your first name and surname.':'',cp:v=>v.replace(/\D/g,'').length<10?'Enter a valid phone number, including the country code.':'',ce:v=>v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'Enter an email address in the correct format, like name@example.com.':'',cm:v=>v.trim().length<10?'Tell us a little more about your enquiry (at least 10 characters).':''};
  const se=(id,m)=>{const e=$('#'+id+'-e');e.textContent=m;e.hidden=!m;const f=e.closest('.field,.ap-consent');if(f)f.classList.toggle('is-invalid',!!m);const i=$('#'+id);if(i)m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid')};
  fm.addEventListener('focusout',e=>{const t=e.target;if(R[t.id]&&t.value.trim())se(t.id,R[t.id](t.value.trim()))});
  fm.addEventListener('input',e=>{const t=e.target;if(R[t.id]&&t.closest('.is-invalid')&&!R[t.id](t.value.trim()))se(t.id,'')});
  fm.addEventListener('change',e=>{if(e.target.id==='cc'&&e.target.checked)se('cc','');if(e.target.name==='cpm')se('cpm','')});
  fm.addEventListener('submit',e=>{e.preventDefault();let first=null;Object.keys(R).forEach(k=>{const m=R[k]($('#'+k).value.trim());se(k,m);if(m&&!first)first=$('#'+k)});
   const pm=$('input[name=cpm]:checked').value;if(pm==='Email'&&!$('#ce').value.trim()){se('ce','Add your email address, or choose another way for us to reply.');first=first||$('#ce')}
   if(!$('#cc').checked){se('cc','Please agree to be contacted so we can reply.');first=first||$('#cc')}
   if(first){first.focus();return}
   const b=$('#csend');b.classList.add('is-loading');b.disabled=true;const name=$('#cn').value.trim().split(/\s+/)[0],topic=$('#cs').value,msg=$('#cm').value.trim();
   setTimeout(()=>{$('#ctBox').innerHTML=`<div class="ct-sent"><svg class="ap-done__check" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path d="M19 33l9 9 17-19"/></svg><span class="eyebrow">Enquiry ready</span><h3>Thank you, ${esc(name)}.</h3><p class="text">We will reply by ${pm==='Phone call'?'phone':pm==='Email'?'email':'WhatsApp'} about your <b>${esc(topic.toLowerCase())}</b>.</p><div class="notice notice--warning" style="margin-top:20px">Design preview: this form is not connected yet, so your enquiry was not sent. To reach us now, send it on WhatsApp.</div><div class="cluster" style="margin-top:24px"><a class="btn btn--primary" href="${waT('Hello, my name is '+name+'. Enquiry: '+topic+'. '+msg)}" target="_blank" rel="noopener">Send on WhatsApp ${ARROW}</a><a class="link-arrow" href="#apply">Start an application ${ARROW}</a></div></div>`},900)})}
}

/* ---------- ROUTER + TRANSITIONS ---------- */
const parse=h=>{h=(h||'').replace(/^#/,'')||'home';
 if(h.startsWith('destination-'))return['destination',h.slice(12)];
 if(h.startsWith('service-'))return['service',h.slice(8)];
 if(h.startsWith('job-'))return['job',h.slice(4)];
 if(h==='apply'||h.startsWith('apply-'))return['apply',h.slice(6)];
 return P[h]?[h,'']:['notfound',''];};
const navKey={home:'home',about:'about',destinations:'destinations',destination:'destinations',services:'services',service:'services',careers:'careers',job:'careers',contact:'contact'};
let first=true;
function go(){
 const [page,arg]=parse(location.hash);const pt=$('#pt');
 const draw=()=>{sid=0;$('#app').innerHTML=P[page](arg);window.scrollTo(0,0);
  document.dispatchEvent(new CustomEvent('udc:route',{detail:{key:navKey[page]||'',page}}));
  document.title=(page==='home'?'':(($('.phero h1')||{}).textContent||'')+' · ')+'Universal Destination Consulting';
  const wa=$('#wa');const d=page==='destination'&&dest(arg),j=page==='job'&&job(arg);wa.href='https://wa.me/2348132999350?text='+encodeURIComponent(d?`Hello, I'm interested in opportunities in ${d.n}.`:j?`Hello, I'm interested in the ${j.t} role.`:'Hello, I\'d like to learn more about your services.');
  afterRender(page);document.dispatchEvent(new CustomEvent('udc:rendered',{detail:{page}}));if(!first)$('#main').focus({preventScroll:true});first=false};
 if(first||reduce){draw();return}
 const fast=matchMedia('(max-width:767px)').matches;pt.className='pt is-in';setTimeout(()=>{draw();requestAnimationFrame(()=>{pt.className='pt is-out'});setTimeout(()=>{pt.className='pt'},fast?380:480)},fast?260:340);
}
addEventListener('hashchange',go);

/* Header, dropdowns and mobile menu live in nav.js */
$('#skip').addEventListener('click',e=>{e.preventDefault();$('#main').focus()});

$('#f-dest').innerHTML=DEST.slice(0,6).map(d=>`<li><a href="#destination-${d.s}">${d.n}</a></li>`).join('')+'<li><a href="#destinations">View all 13</a></li>';
$('#f-serv').innerHTML=SERV.slice(0,5).map(s=>`<li><a href="#service-${s.s}">${s.n}</a></li>`).join('')+'<li><a href="#services">All services</a></li>';
$('#yr').textContent=new Date().getFullYear();
$('#totop').addEventListener('click',()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
$('#app').addEventListener('click',e=>{const b=e.target.closest('.jb__more');if(!b)return;const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.closest('.jb').classList.toggle('is-open',o)});
window.UDC={DEST,SERV,scene,flag};
document.dispatchEvent(new Event('udc:data'));
go();
}
