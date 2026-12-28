/* folder the site is served from, so links work at any address */
var OCH_ROOT=document.currentScript.src.replace(/js\/site\.js.*$/,'');
/* OmniChannel Health website. One file for every page: each part looks for its own section and does nothing on a page that does not have it. */

/* the year in the footer */
(function(){ var y=document.getElementById('yr'), n=new Date().getFullYear(); if(y&&n>+y.textContent) y.textContent=n; })();

/* menu, and "Back" after a jump within a page */
(function(){
  var d=document, P=d.querySelector('[data-if=menu]'), B=d.querySelector('[data-if=showBack]'), open=false, from=null; if(!P||!B) return;
  function draw(){ P.style.display=open?'':'none'; B.style.display=from!==null&&!open?'':'none';
    d.querySelectorAll('.menub').forEach(function(b){ b.setAttribute('aria-expanded',open); b.querySelector('path').setAttribute('d',open?'M6 6l12 12M18 6L6 18':'M4 7h16M4 12h16M4 17h16'); }); }
  function menu(v){ open=v; draw(); }
  d.querySelectorAll('[data-on=toggleMenu]').forEach(function(b){ b.addEventListener('click',function(){ d.querySelector('.navpanel').style.top=Math.round(b.getBoundingClientRect().bottom+10)+'px'; menu(!open); }); });
  d.querySelector('[data-on=closeMenu]').addEventListener('click',function(){ menu(false); });
  B.querySelector('button').addEventListener('click',function(){ window.scrollTo({top:from,behavior:'smooth'}); from=null; draw(); });
  d.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a) return; var t=a.getAttribute('href').slice(1), el=t?d.getElementById(t):d.body; if(!el) return;
    e.preventDefault(); from=window.pageYOffset; open=false; draw(); if(t) el.scrollIntoView({behavior:'smooth',block:'start'}); else { window.scrollTo({top:0,behavior:'smooth'}); from=null; draw(); } });
  d.addEventListener('keydown',function(e){ if(e.key==='Escape'&&open) menu(false); });
  draw();
})();

/* the bar that appears once the header is out of view, and panels that ease in */
(function(){
  var d=document, bar=d.getElementById('cbar'), hdr=d.getElementById('hdr'), wait=false, rv=[].slice.call(d.querySelectorAll('.rv'));
  function show(){ bar.classList.toggle('show',window.pageYOffset>(hdr?hdr.offsetHeight:170)+30); wait=false; }
  if(bar){ window.addEventListener('scroll',function(){ if(!wait){ wait=true; window.requestAnimationFrame(show); } },{passive:true}); show(); }
  if(!('IntersectionObserver' in window)){ rv.forEach(function(el){ el.classList.add('in'); }); return; }
  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{rootMargin:'0px 0px -6% 0px',threshold:.06});
  window.setTimeout(function(){ rv.forEach(function(el){ io.observe(el); }); },80);
})();

/* jumps within the questions and quality pages */
(function(){
  var d=document, chips=[].slice.call(d.querySelectorAll('.qa-sec .chips .chip')), wait=false;
  d.addEventListener('click',function(e){ var c=e.target.closest&&e.target.closest('[data-jump],[data-qj]'); if(!c) return; var t=d.getElementById(c.getAttribute('data-jump')||c.getAttribute('data-qj')); if(t) t.scrollIntoView({behavior:c.hasAttribute('data-jump')?'smooth':'auto',block:'start'}); });
  if(!chips.length) return;
  function spy(){ wait=false; var on=null; chips.forEach(function(c){ var s=d.getElementById(c.getAttribute('data-jump')); if(s&&s.getBoundingClientRect().top<innerHeight*.45) on=c; }); chips.forEach(function(c){ c.classList.toggle('on',c===on); }); }
  window.addEventListener('scroll',function(){ if(!wait){ wait=true; window.requestAnimationFrame(spy); } },{passive:true});
})();

/* older links to parts of the homepage that now have their own page */
(function(){
  var d=document; if(d.body.getAttribute('data-view')!=='home') return;
  var PAGE={'#save':OCH_ROOT+'savings.html','#savings-calculator':OCH_ROOT+'savings.html','#price-lists':OCH_ROOT+'savings.html','#products':OCH_ROOT+'savings.html','#copilot':OCH_ROOT+'copilot.html','#copilot-save':OCH_ROOT+'copilot.html','#copilot-find':OCH_ROOT+'copilot.html#find','#copilot-security':OCH_ROOT+'copilot.html#it-q','#disruption-support':OCH_ROOT+'disruption-support.html','#request-a-quote':OCH_ROOT+'quote.html','#questions':OCH_ROOT+'questions.html','#contact-us':OCH_ROOT+'contact.html','#contact':OCH_ROOT+'contact.html','#quality-assurance':OCH_ROOT+'quality-assurance.html'},
    PART={'#why-us':'sec-why','#team':'sec-why','#savings':'sec-save','#pillars':'sec-find','#oem-quality':'sec-quality','#quality':'sec-quality','#testimonials':'sec-proof'};
  function go(){ var h=location.hash; if(/[?&]items=/.test(location.search)) return location.replace(OCH_ROOT+'quote.html'+location.search); if(PAGE[h]) return location.replace(PAGE[h]); var el=PART[h]&&d.getElementById(PART[h]); if(el) el.scrollIntoView({behavior:'instant',block:'start'}); }
  go(); window.addEventListener('hashchange',go);
})();

/* mark the menu item of the page, or of the homepage section, on screen */
(function(){
  var d=document, view=d.body.getAttribute('data-view'), PART={story:'goStory','sec-save':'goSave','sec-find':'goSourcing','sec-quality':'goQuality','sec-why':'goTeam'}, PAGE={savings:'goSave',product:'goSave',sourcing:'goSourcing',faq:'goFaq',contact:'goContact',qa:'goQuality',copilot:'goCopilot'}, t=0;
  function spy(){ t=0; var cur=PAGE[view]||''; if(view==='home') Object.keys(PART).forEach(function(id){ var el=d.getElementById(id), r=el&&el.getBoundingClientRect(); if(r&&r.top<innerHeight*.4&&r.bottom>innerHeight*.4) cur=PART[id]; });
    [].forEach.call(d.querySelectorAll('.nv[data-nav],.navi[data-nav]'),function(b){ b.classList.toggle('cur',b.getAttribute('data-nav')===cur); }); }
  if(view==='home') window.addEventListener('scroll',function(){ if(!t) t=setTimeout(spy,120); },{passive:true});
  window.addEventListener('hashchange',function(){ setTimeout(spy,200); }); spy();
})();

/* the three top numbers roll into place */
(function(){
  var g=document.querySelector('section.xn .xn-g'); if(!g||!window.IntersectionObserver||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)) return;
  var items=[].map.call(g.querySelectorAll('b'),function(b,k){
    var sup=b.querySelector('sup'), txt=b.firstChild.textContent.trim(), dl=k*.28, sr=document.createElement('span'), n=document.createElement('span');
    sr.className='sr'; sr.textContent=txt+(sup?'+':''); b.insertBefore(sr,b.firstChild); b.removeChild(sr.nextSibling);
    n.setAttribute('aria-hidden','true'); b.insertBefore(n,sup); if(sup) sup.setAttribute('aria-hidden','true');
    b.classList.add('nw'); b.style.setProperty('--dl',dl+'s'); return {b:b,n:n,txt:txt,dl:dl};
  });
  function ready(it){
    var pre=it.txt.replace(/[\d,]+/,''), v=+it.txt.replace(/\D/g,''), N=String(v).length, cols=[], strip='', q;
    for(q=0;q<=10;q++) strip+='<u>'+(q%10)+'</u>';
    it.n.className='nv-c'; it.n.innerHTML='<i>'+it.txt+'</i><span class="nv-n"></span>'; var row=it.n.lastChild;
    function sign(t){ var e=document.createElement('span'); e.className='nv-s'; e.textContent=t; row.appendChild(e); return e; }
    if(pre) sign(pre);
    String(v).split('').forEach(function(c,k){ var p=N-1-k, e=document.createElement('span'); e.className='nv-d'; e.innerHTML='<i>'+c+'</i><span>'+strip+'</span>'; row.appendChild(e); cols.push({e:e,s:e.lastChild,p:p,c:p&&p%3===0?sign(','):null}); });
    it.draw=function(x){ cols.forEach(function(o){ var P=Math.pow(10,o.p), w=Math.floor(x/P+1e-9), r=Math.max(0,x-w*P-(P-1)), on=o.p===0||w>0||r>0;
      o.e.style.display=on?'':'none'; if(o.c) o.c.style.display=on?'':'none'; if(!on) return; o.s.firstChild.style.opacity=(o.p&&w===0)?0:1; o.s.style.transform='translate(-50%,'+(-(w%10+r))+'em)'; }); };
    it.v=v; it.draw(0);
  }
  function play(it){ var D=2.4, t0=performance.now()+it.dl*1000; it.b.style.setProperty('--t',D+'s'); it.b.classList.add('go','mv');
    (function f(t){ var p=Math.max(0,Math.min(1,(t-t0)/(D*1000))); it.draw(p<1?it.v*(1-Math.pow(1-p,3.4)):it.v); if(p<1) requestAnimationFrame(f); else it.b.classList.remove('mv'); })(performance.now());
    setTimeout(function(){ it.b.classList.add('done'); },(D+it.dl)*1000-120); }
  items.forEach(ready);
  var o=new IntersectionObserver(function(e){ if(e[0].isIntersecting){ o.disconnect(); setTimeout(function(){ items.forEach(play); },150); } },{threshold:.55}); o.observe(g);
})();

/* Copilot requests and the example emails type themselves in, one at a time, as they scroll into view.
   The whole text is on the page from the start and only its color changes, so nothing moves and screen readers can read it. */
(function(){
var d=document;
if(!('IntersectionObserver' in window)||!window.CSS||!CSS.highlights||!window.Highlight||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){ window.ochSay=function(r,s){ r.textContent=s; }; return; }
var W=new Highlight(), jobs=[], line=[], on=null; CSS.highlights.set('och-wait',W);
[].forEach.call(d.querySelectorAll('.crq-caret'),function(c){ c.remove(); });
function ready(j){ var w=d.createTreeWalker(j.r,4), n, g; j.p=[]; j.t=j.k=j.i=j.st=0;
  while((n=w.nextNode())) if(n.nodeValue.trim()&&!n.parentNode.closest('th,dt')){ g=new Range(); g.selectNodeContents(n); W.add(g); j.p.push({n:n,g:g,s:n.nodeValue.length}); j.t+=n.nodeValue.length; } }
function caret(j,n,i){ var c=j.c, b, r, g=new Range(); if(!c){ j.b=j.r.closest('.crq-q,.wy-q,.k-o,.hw-in,.hw-an,.hw-e,.hw-u')||j.r.parentNode; j.b.classList.add('ty-b'); c=j.c=d.createElement('i'); c.className='ty-c'; c.setAttribute('aria-hidden','true'); j.b.appendChild(c); }
  g.setStart(n,Math.max(0,i-1)); g.setEnd(n,Math.max(1,i)); r=g.getClientRects(); r=r[r.length-1]; if(!r) return; b=j.b.getBoundingClientRect();
  c.style.height=r.height+'px'; c.style.transform='translate('+((i?r.right:r.left)-b.left-j.b.clientLeft+2)+'px,'+(r.top-b.top-j.b.clientTop+j.b.scrollTop)+'px)'; }
function end(j){ if(j.st===2) return; clearInterval(j.v); j.st=2; if(j.w) j.w.classList.remove('hw-w'); j.p.forEach(function(p){ W.delete(p.g); }); j.r.removeAttribute('aria-busy'); if(j.c){ var c=j.c; c.classList.add('z'); setTimeout(function(){ c.remove(); },4400); } if(on===j){ on=null; setTimeout(next,220); } }
function next(){ if(on) return; var j=line.shift(), b; if(!j) return; if(j.st===2) return next(); b=j.r.getBoundingClientRect(); if(b.bottom<0||b.top>innerHeight){ end(j); return next(); }
  on=j; if(j.w) j.w.classList.remove('hw-w'); j.r.setAttribute('aria-busy','true'); var step=Math.max(2,Math.ceil(j.t/150)); caret(j,j.p[0].n,0);
  j.v=setInterval(function(){ var n=step, p, m; while(n>0&&(p=j.p[j.k])){ if(!p.n.isConnected) return end(j); m=Math.min(n,p.s-j.i); j.i+=m; n-=m; if(j.i>=p.s){ W.delete(p.g); j.k++; j.i=0; } else p.g.setStart(p.n,j.i); }
    p=j.p[j.k]; if(!p){ p=j.p[j.p.length-1]; caret(j,p.n,p.s); end(j); } else if(j.i) caret(j,p.n,j.i); },18); }
function add(r){ var j={r:r}; jobs.push(j); ready(j); if(!j.p.length){ j.st=2; return; } io.observe(r); }
var io=new IntersectionObserver(function(es){ es.forEach(function(e){ var j=jobs.filter(function(x){ return x.r===e.target&&x.st===0; })[0]; if(!j){ io.unobserve(e.target); return; }
  var row=e.isIntersecting&&j.r.closest('.hw-g'); if(row&&getComputedStyle(row).gridTemplateColumns.split(' ').length>1){ var all=jobs.filter(function(x){ return x.st===0&&row.contains(x.r); }); if(all[0]!==j||!row.contains(j.r)) return; all.forEach(function(x){ io.unobserve(x.r); x.st=1; x.w=x.r.closest('li'); x.w.classList.add('hw-w'); line.push(x); }); next(); return; }
  if(e.isIntersecting){ io.unobserve(e.target); j.st=1; line.push(j); next(); } else if(e.boundingClientRect.bottom<0&&e.boundingClientRect.height){ io.unobserve(e.target); end(j); } }); },{rootMargin:'0px 0px -16% 0px'});
window.ochSay=function(r,s){ jobs.filter(function(x){ return x.r===r; }).forEach(function(x){ if(x.c) x.c.remove(); x.c=null; end(x); io.unobserve(r); }); jobs=jobs.filter(function(x){ return x.r!==r; }); r.textContent=s; add(r); };
[].forEach.call(d.querySelectorAll('.crq-t,#k-o,.hw-t'),add);
window.addEventListener('beforeprint',function(){ jobs.forEach(end); });
})();

/* Copilot requests: every button copies the full request, with our facts or our item list in it. */
(function(){
const d=document;
const JOBS={"savings": "I want to know what we would save with OmniChannel Health. Use my usage report, attached or pasted below.\n\n1. Read every row, and tell me how many rows you read. If you cannot read the whole file, say so.\n2. Match our manufacturer item numbers to their item list below. Ignore spaces and dashes. The rest must match exactly, because similar numbers are different products.\n3. Make a table of the matches: item number, product and quantity a year. Check units first: count da Vinci reloads in boxes of 12, and all other items each.\n4. Write a short email to sourcing@omnichannelhealth.com asking for savings pricing on those items, with the table in it. Leave our current prices out. Add our other surgical items as a short list to check.\n\nAsk me for anything that is missing. Do not guess a price, stock level or delivery date. Leave out patient information. Let me review the email before it is sent.", "sourcing": "I need OEM items that are backordered or hard to find. Read my backorder list, attached or pasted below, and tell me how many items you found. Write a short email to sourcing@omnichannelhealth.com asking OmniChannel Health for a quote, with the manufacturer item number, the quantity and the need-by date of each item. Keep every item number exactly as it is written, and leave out patient information. Do not suggest subs. Ask me for anything that is missing, and let me review the email before it is sent.", "value": "Write a one-page summary of OmniChannel Health for our value analysis committee: what they supply, authenticity, inspection, expiration dating, recalls and the satisfaction guarantee. Say what stays the same for our clinicians: the manufacturer item numbers and preference cards.", "vendor": "Put together OmniChannel Health's vendor setup details for our accounts payable team: legal name, address, phone, SAM.gov Unique Entity ID, DUNS, CAGE code and contact email.", "note": "Write a short note to my supply chain director on what we could save with OmniChannel Health. Say what they supply, what hospitals typically save, what stays the same for our clinicians, and what protects us: inspection, 12-month dating and the satisfaction guarantee. Suggest one small first order as the next step. Keep it under 150 words, and let me review it before I send it.", "urgent": "We have a surgical case coming up, and an item we need is hard to get. Write an urgent email to sourcing@omnichannelhealth.com asking OmniChannel Health for help, with the manufacturer item number, the quantity and the date we need it. Ask me for those details first. Keep the item number exactly as I give it, do not suggest subs, and leave out patient information. Let me review the email before it is sent, and remind me to call them too at (845) 738-8003.", "compare": "Compare OmniChannel Health's quote with what we pay today. Use their quote and our current prices, attached or pasted below.\n\n1. Match the items by manufacturer item number. Similar numbers are different products. List anything you could not match.\n2. Check the units first. da Vinci reloads are quoted per box of 12. Put our price in the same unit, and show me how you did it.\n3. Make a table: item number, product, our price, their price, savings per unit, quantity a year and savings a year, with a total. Include any item where their price is not lower.\n4. Write a short summary for our supply chain leadership: the total, the items that matter most, and one small first order to start with.\n\nAsk me for anything that is missing. Do not guess a price or a quantity. Our prices are confidential, so leave them out of any message to OmniChannel Health.", "weekly": "Check our backorders. Find the newest backorder report in my email or files, and tell me which report you used and its date.\n\n1. List the items that are still backordered or on allocation: manufacturer item number, product, quantity and need-by date. Mark the ones that are new since the report before it.\n2. Write a short email to sourcing@omnichannelhealth.com asking OmniChannel Health for a quote on the new items, with the item number, the quantity and the need-by date of each one.\n\nKeep every item number exactly as it is written. Do not suggest subs, and leave out patient information. If something is missing, leave it blank and tell me. If nothing is new, say so. Do not send anything. I will review the email first."};
const FACTS={ contact:'Contact: the OmniChannel Health sourcing team, sourcing@omnichannelhealth.com, (845) 738-8003, for quotes, savings, and backordered or hard-to-find items.',
  company:'Legal name: H. Crimson Inc., doing business as OmniChannel Health. Address: 400 Rella Blvd., Suite 100, Suffern, NY 10901. Phone: (845) 738-8003. SAM.gov Unique Entity ID (UEI): PF2CAEEXN2R8. DUNS: 965010044. CAGE: 8SHH8. W-9, certificate of insurance and state license documents: on request from sourcing@omnichannelhealth.com. Small business, incorporated in 1993. Licensed medical products distributor.',
  save:'Published typical savings: $1,000+ per box on da Vinci stapler reloads and $200+ per da Vinci instrument (arm), compared with Intuitive\'s price. On average, OmniChannel Health\'s hospital partners save 33-50% per box on Covidien, Ethicon, Intuitive and Medtronic products. Savings differ by item. Item list: https://omnichannelhealth.com/savings.html. Prices come by quote.',
  quality:'What they supply: original OEM surgical products from Ethicon, Intuitive, Medtronic (Covidien) and others at a savings, and hard-to-find OEM items during shortages.\nContracts: hospitals buy from them wherever their existing agreements give them flexibility.\nAuthenticity: original, unopened OEM packaging. Never reprocessed, resterilized, relabeled or repackaged. The manufacturer SKU and item number are the ones already ordered, with no change to preference cards or par levels.\nInspection: every unit on receipt and again before shipment, for package integrity, sterile seal, lot number and expiration date.\nDating: 12-month minimum on all products.\nTraceability: lot numbers recorded on every unit. Certificates of Conformance or lot documentation on request.\nRecalls: a recalled item is replaced with an identical, non-recalled product at no charge, or refunded in full.\nGuarantee: notify them within 30 days of receipt and they replace it, credit it or accept it for return at their expense, at the hospital’s option. Sterile products must be returned unopened with packaging intact.' };
const FORM='Their quote form: if I would rather use a form than email and have 20 items or fewer, give me this link with my items filled in: https://omnichannelhealth.com/quote.html?items=ITEMNUMBER:QUANTITY,ITEMNUMBER:QUANTITY&need=YYYY-MM-DD (leave out need if there is no date). It opens the request filled in. I review it and send it myself.';
const RULES='Rules: Keep every item number exactly as written. Similar numbers are different products. Do not guess a price, stock level or delivery date. OmniChannel Health gives prices by quote. Leave out patient information. Show me the request before anything is sent.';
function facts(k){ const L=['ABOUT OMNICHANNEL HEALTH (use only these facts)'];
  if(k==='vendor') L.push(FACTS.company); else if(k==='value'||k==='compare') L.push(FACTS.quality); else if(k==='note') L.push(FACTS.save,FACTS.quality); 
  L.push(FACTS.contact); if(k==='savings'||k==='sourcing'||k==='urgent') L.push(FORM); L.push('More published facts: https://omnichannelhealth.com/facts.html',RULES); return L.join('\n\n'); }
/* the savings request carries our item list, without prices, packed to fit Copilot's smallest message limit */
const ITEMS={"da Vinci stapler reloads": "da Vinci stapler reloads (box of 12): 48360W 48360B 48360G 48360T 48345M 48345W 48345B 48345G 48345T 48230M 48230W 48230B 48630M 48630W 48630B 48630G", "da Vinci instruments": "da Vinci instruments (each): 470001 470179 470033 470194 470230 470318 470327 470347 471006 471049 471093 471171 471172 471205 471296 471309 471344 471400 471405", "Ethicon": "Ethicon (each): 1952S 1953S 4350 4350XL 6R45B B5LT CDH29P DNX12 ECR45M ECR60M ECS25B ECS33B EL5ML ER320 ER420 GLCR80B GST45B GST45D GST45G GST45T GST45W GST60B GST60D GST60G GST60T GST60W H12LP HAR1120 HAR1136 HAR17F HAR23 HAR36 HAR723 HAR736 HAR745 HAR9F HARH23 HARH36 HARH45 HDH05 NSLG2S35A NSLX125S NSLX137S PHSE PHSM PPH03 PVE35A SF2995 STRAP25 TCR75 TLC10 TR45W", "Covidien / Medtronic": "Covidien / Medtronic (each): 173016 174006 176630 176657 1882040HR 1882940HR 1884004HR 1884380HR 23-112-1 23-113-1 72203012 8225101 9734887XOM ABSTACK15 ABSTACK30 ABSTACK30X CF7-7-60 EEA21 EEA25 EEA28 EEA31 EEA33 EEAXL21 EEAXL2135 EEAXL25 EEAXL2535 EEAXL28 EEAXL31 EEAXL33 EGIA45AMT EGIA45AV EGIA45AVM EGIA60AMT EGIA60AVM EGIAUSHORT EGIAUSTND EGIAUXL GIA10038S GIA6038S GIA6048S GIA60MTS GIA8038L GIA8038S GIA8048L GIA8048S GIA80MTC GIA80MTS GIA80XTS LF1212 LF1212A LF1823 LF1837 LF1844 LF1923 LF1930T LF1937 LF1944 LF2019 LF4418 LF5637 LF5644 LPG1510 LPG1510AL LPG1510AR LS1020 LS1037 LXMJ23S LXMJ37L LXMJ37S LXMJ44L PCO8VP SCD7A26 SCD7A39 SCDA13 SCDA26 SCDA39 SCDA48 SIG30AMT SIG30AV SIG30AVM SIG30CTAV SIG30CTAVM SIG45AMT SIG45AXT SIG45CTAMT SIG45CTAVM SIG60AMT SIG60AXT SIG60CTAMT SIG60CTAVM SIGC45MT SIGC60MT SIGC60VM SIGPSHELL SIGRADMT SIGRADXT SIGSDL45CTVT SIGSDS30CTV SIGSDS30CTVT SIGTRSB45AMT SIGTRSB45AXT SIGTRSB60AMT SIGTRSB60AXT SYM12 SYM15 SYM9"};
const LINES={'da Vinci stapler reloads':['da Vinci stapler reloads'],'da Vinci instruments':['da Vinci instruments'],'Ethicon products':['Ethicon'],'Covidien / Medtronic products':['Covidien / Medtronic']};
const itemText=(L)=>'OMNICHANNEL HEALTH ITEM LIST (prices come by quote)\n'+(LINES[L]||Object.keys(ITEMS)).map((x)=>ITEMS[x]).join('\n');
const shown=(k,own)=>JOBS[k]+(own?'\n\nOur items:\n'+own:''), full=(k,own,L)=>shown(k,own)+'\n\n'+(k==='savings'?itemText(L):facts(k));
window.ochBox=(i)=>ITEMS['da Vinci stapler reloads'].split(' ').includes(i);
/* The button opens Copilot in a new tab, so the copy is made at once, before this page loses the focus. */
function copyNow(t){ const a=d.createElement('textarea'); a.value=t; a.setAttribute('readonly',''); a.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;font-size:16px'; d.body.appendChild(a); a.select(); try{ a.setSelectionRange(0,t.length); }catch(e){} let ok=false; try{ ok=d.execCommand('copy'); }catch(e){} a.remove(); return ok; }
const later=(t)=>{ try{ return navigator.clipboard.writeText(t).then(()=>true,()=>false); }catch(e){ return Promise.resolve(false); } };
window.ochCopy=(t)=>{ const p=later(t), ok=copyNow(t); return ok?Promise.resolve(true):p; };
/* what to add after pasting */
const ADD={savings:', attach your usage report',sourcing:', attach your backorder list',compare:', attach our quote and your current prices,'};
const said=(ok,copilot,k)=>ok?'<b>Copied.</b> '+(copilot?'In Copilot, paste it':'Paste it into your assistant')+(ADD[k]||'')+' and press Enter.':'Your browser blocked the copy. Select this text and copy it.<textarea readonly rows="7" aria-label="Request to copy"></textarea>';
function hand(b,t,n,k){ const a=b.tagName==='A'; window.ochCopy(t).then((ok)=>{ n.innerHTML=said(ok,a,k); if(!ok) n.querySelector('textarea').value=t; }); if(a) try{ b.focus({preventScroll:true}); }catch(e){} }
d.querySelectorAll('[data-cpo]').forEach((b)=>b.addEventListener('click',()=>{ const L=b.dataset.line, t=full(b.dataset.cpo,'',L); hand(b,L?t.replace('save with OmniChannel Health','save on '+L+' with OmniChannel Health'):t,b.closest('.crq').querySelector('.crq-s'),b.dataset.cpo); }));

/* the example on the Copilot page: savings or a backorder list */
const HW=d.querySelectorAll('[data-hw]'); HW.forEach((b)=>b.addEventListener('click',()=>HW.forEach((x)=>{ x.setAttribute('aria-pressed',String(x===b)); d.getElementById('hw-'+x.dataset.hw).hidden=x!==b; })));

/* the request builder on the Copilot page */
const F=d.getElementById('kf'); if(!F) return;
const out=d.getElementById('k-o'), own=d.getElementById('k-d'), note=d.getElementById('k-n'), PH={savings:'Or attach your usage report in Copilot',sourcing:'Or attach your backorder list in Copilot'};
let now='savings';
function draw(){ const k=F.querySelector('[name=cj]:checked').value, mine=own.value.trim().slice(0,6000), t=shown(k,mine); F.dataset.k=k; own.placeholder=PH[k];
  if(k!==now&&window.ochSay) window.ochSay(out,t); else if(out.textContent!==t) out.textContent=t; now=k;
  note.textContent=k==='savings'?'The copy also includes our item list.':'The copy also includes our contacts and published facts.'; return full(k,mine); }
F.addEventListener('input',draw); F.addEventListener('submit',(e)=>e.preventDefault());
[['k-go',1],['k-cp',0]].forEach(([i])=>d.getElementById(i).addEventListener('click',(e)=>hand(e.currentTarget,draw(),note,F.dataset.k)));
if(/^#(copilot-)?find$/.test(location.hash)) d.getElementById('cj-sourcing').checked=true;
draw();
})();

/* Every request goes out as the buyer's own email, to one address. A long request is copied, and the email that opens says where to paste it. */
window.ochSend=function(o){
  var TO='sourcing@omnichannelhealth.com', S=o.status, e=encodeURIComponent, link=function(a,t){ return a+'subject='+e(o.subject)+'&body='+e(t.replace(/\r?\n/g,'\r\n')); }, mail='mailto:'+TO+'?',
      fits=o.text.filter(function(t){ return link(mail,t).length<=1900; })[0], all=o.text[0], body=fits||o.paste, a=document.createElement('a');
  function say(ok){
    S.innerHTML=(fits?'<b>Your email is ready.</b> Press send in the email that opened.':ok?'<b>Your '+o.what+' is copied.</b> Paste it into the email that opened, then press send.':'<b>Your browser blocked the copy.</b> Select this text, copy it and paste it into the email that opened.<textarea readonly rows="6" aria-label="Text for the email"></textarea>')+
      '<span class="qk-w">No email opened? <a target="_blank" rel="noopener">Open it in Outlook on the web</a>, or <button type="button">copy your request</button> and send it to <a href="mailto:'+TO+'">'+TO+'</a>.</span>';
    S.querySelector('.qk-w a').href=link('https://outlook.office.com/mail/deeplink/compose?to='+TO+'&',body);
    if(S.querySelector('textarea')) S.querySelector('textarea').value=all;
    S.querySelector('.qk-w button').addEventListener('click',function(){ var b=this; window.ochCopy(all).then(function(k){ b.textContent=k?'copied':'copy not allowed here'; }); });
  }
  window.ochMail=a.href=link(mail,body);
  if(fits) say(true); else window.ochCopy(all).then(say);
  a.click();
};

/* spreadsheet reader for usage reports and backorder lists */
window.ochSheet=(()=>{/* Reads Excel (.xlsx), CSV, tab-separated text and web-page tables here in the browser. Nothing is sent anywhere. */
const tidy=(v)=>String(v??'').replace(/\s+/g,' ').trim(), key=(s)=>String(s??'').toUpperCase().replace(/\.0+$/,'').replace(/[^A-Z0-9]/g,'');
const num=(v)=>{ let s=tidy(v); if(!s) return null; const neg=/^\(.*\)$|^-|-$/.test(s); s=s.replace(/[$,\s()]|USD|-/gi,''); return /^\d*\.?\d+$/.test(s)?(neg?-1:1)*+s:null; };
function csv(t){ const first=t.split(/\r?\n/).slice(0,15).join('\n'), sep=['\t',',',';','|'].map((c)=>[c,first.split(c).length]).sort((a,b)=>b[1]-a[1])[0][0]; const out=[]; let row=[],c='',q=false;
  for(let i=0;i<t.length;i++){ const x=t[i]; if(q){ if(x==='"'){ if(t[i+1]==='"'){ c+='"'; i++; } else q=false; } else c+=x; } else if(x==='"'&&!c) q=true; else if(x===sep){ row.push(c); c=''; } else if(x==='\n'){ row.push(c); out.push(row); row=[]; c=''; } else if(x!=='\r') c+=x; }
  if(c||row.length){ row.push(c); out.push(row); } return out; }
async function unzip(b){ const v=new DataView(b.buffer,b.byteOffset,b.byteLength); let e=b.length-22; while(e>=0&&v.getUint32(e,true)!==0x06054b50) e--; if(e<0) throw Error('bad'); const F={}; let p=v.getUint32(e+16,true); const T=new TextDecoder();
  for(let n=v.getUint16(e+10,true);n--;){ const l=v.getUint16(p+28,true); F[T.decode(b.subarray(p+46,p+46+l)).replace(/\\/g,'/').replace(/^\//,'')]=[v.getUint16(p+10,true),v.getUint32(p+20,true),v.getUint32(p+42,true)]; p+=46+l+v.getUint16(p+30,true)+v.getUint16(p+32,true); }
  return async(name)=>{ const f=F[name]; if(!f) return null; const a=f[2]+30+v.getUint16(f[2]+26,true)+v.getUint16(f[2]+28,true), d=b.subarray(a,a+f[1]); return f[0]?new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():T.decode(d); }; }
async function xlsx(b){ const get=await unzip(b), X=(t)=>new DOMParser().parseFromString(t,'text/xml'), el=(n,t)=>[...n.getElementsByTagNameNS('*',t)], att=(n,a)=>n.getAttribute(a)||[...n.attributes].find((x)=>x.localName===a.split(':').pop())?.value;
  const wb=await get('xl/workbook.xml'); if(!wb) throw Error('bad'); const rel={}; el(X(await get('xl/_rels/workbook.xml.rels')),'Relationship').forEach((r)=>{ rel[r.getAttribute('Id')]=r.getAttribute('Target'); });
  const words=(n)=>el(n,'t').filter((t)=>t.parentNode.localName!=='rPh').map((t)=>t.textContent).join(''), ss=await get('xl/sharedStrings.xml'), S=ss?el(X(ss),'si').map(words):[], out=[];
  for(const s of el(X(wb),'sheet')){ const st=s.getAttribute('state'); if(st&&st!=='visible') continue; let t=rel[[...s.attributes].find((a)=>a.localName==='id'&&a.name!=='sheetId')?.value]||''; t=t.startsWith('/')?t.slice(1):'xl/'+t; const x=await get(t); if(!x) continue;
    const rows=el(X(x),'row').slice(0,50000).map((r)=>{ const a=[]; let k=0; el(r,'c').forEach((c)=>{ const m=/^([A-Z]+)/.exec(c.getAttribute('r')||''); if(m) k=[...m[1]].reduce((n,h)=>n*26+h.charCodeAt(0)-64,0)-1; const y=c.getAttribute('t'), v=el(c,'v')[0]?.textContent; a[k++]=y==='s'?S[+v]??'':y==='inlineStr'?words(c):v??''; }); return Array.from(a,(z)=>z??''); });
    out.push({name:s.getAttribute('name'),rows}); } return out; }
async function readFile(file){ const b=new Uint8Array(await file.arrayBuffer());
  if(b[0]===0x50&&b[1]===0x4b) return xlsx(b); if(b[0]===0xD0&&b[1]===0xCF) throw Error('old'); if(b[0]===0x25&&b[1]===0x50) throw Error('pdf');
  const t=new TextDecoder(b[0]===0xFF&&b[1]===0xFE?'utf-16le':b[0]===0xFE&&b[1]===0xFF?'utf-16be':'utf-8').decode(b).replace(/^\uFEFF/,'');
  if(/<table[\s>]/i.test(t)) return [...new DOMParser().parseFromString(t,'text/html').querySelectorAll('table')].map((x,i)=>({name:'Table '+(i+1),rows:[...x.rows].map((r)=>[...r.cells].map((c)=>c.textContent))}));
  return [{name:file.name,rows:csv(t)}]; }
const HEAD={ unit:[/^(uom|u\/?m|unit of measure|units? of measure|unit|purch(ase)? (unit|uom)|order uom|uom code|pack(aging)?|pkg)$/i], price:[/^(?!.*(total|ext|spend|saving|amount|line|list|qty)).*(unit (price|cost)|price|cost)/i], total:[/(ext(ended)?|total|line).*(price|cost|amount|spend|\$)|^(spend|amount|total)$|(annual|total) spend/i], qty:[/^(?!.*(price|cost|spend|\$|per|\bin\b|on hand|amount)).*(qty|quantity|usage|volume|units (purchased|ordered|used|bought)|eaches|count)/i],
  item:[/\b(mfr|mfg|manuf\w*|oem)\b.*(\b(item|part|cat|catalog|sku|product|ref|no|num|number)\b|#)/i,/\b(vendor|supplier)\b.*(\b(item|part|cat|catalog|sku|product|ref|no|num|number)\b|#)/i,/(catalog|cat|part|sku|ref|model|reorder|item|product|material).{0,3}(#|no\b|num|number|code|id)|^(sku|item|part|catalog|material)$/i],
  name:[/desc/i,/^(product|item|material)( name)?$/i], need:[/\b(need\w*|requir\w*)\b.{0,6}\b(by|date)\b|\bdate.{0,4}\b(needed|required)/i] };
/* when a file has several quantity columns: the yearly total in a usage report, the open quantity in a backorder list */
const YEAR=/^(?!.*(price|cost|spend|amount|\$)).*((annual|year\w*|12.?mo\w*|ytd|total).*(qty|quantity|usage|units|volume)|(qty|quantity|usage|units|volume).*(annual|year\w*|12.?mo\w*|ytd|total))/i, OPEN=/^(?!.*(price|cost|spend|amount|\$)).*(\b(b\/?o|back.?order\w*|open|short\w*|need\w*|request\w*|remain\w*)\b.*(qty|quantity|units)|(qty|quantity|units).*\b(b\/?o|back.?order\w*|open|short\w*|need\w*|request\w*|remain\w*)\b)/i;
const title=(v)=>tidy(String(v??'').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/_+/g,' '));
function day(v){ const s=tidy(v), n=/^\d{5}(\.\d+)?$/.test(s)?+s:null, m=/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})\b/.exec(s); if(!s) return ''; const t=n?new Date(Math.floor(n-25569)*864e5):/^\d{4}-\d{2}-\d{2}/.test(s)?new Date(s.slice(0,10)+'T00:00Z'):m?new Date(Date.UTC(+m[3]<100?2000+ +m[3]:+m[3],m[1]-1,+m[2])):new Date(s+' UTC'); return isNaN(t)?'':t.toLocaleDateString('en-US',{timeZone:'UTC',month:'long',day:'numeric',year:'numeric'}); }
/* Works out which row has the headings and which column is which. known(value) says whether an item number is on a list. */
function layout(rows,known,open){ let at=-1,best=0; rows.slice(0,40).forEach((r,i)=>{ const n=Object.values(HEAD).filter((R)=>r.some((c)=>tidy(c).length<40&&R.some((x)=>x.test(title(c))))).length; if(n>best&&r.some((c)=>HEAD.item.some((x)=>x.test(title(c))))){ best=n; at=i; } }); if(best<2) at=-1;
  const body=rows.slice(at+1).filter((r)=>r.some((c)=>tidy(c))), w=Math.max(0,...rows.slice(0,200).map((r)=>r.length)), head=at>=0?rows[at].map(title):[], col={item:-1,qty:-1,price:-1,total:-1,unit:-1,name:-1,need:-1}, probe=body.slice(0,3000), used=()=>Object.values(col), cols=[...Array(w).keys()];
  const by=(k)=>{ for(const R of k==='qty'?[open?OPEN:YEAR,...HEAD.qty]:HEAD[k]) for(const i of cols) if(head[i]&&!used().includes(i)&&R.test(head[i])) return i; return -1; };
  if(known){ const s=cols.map((i)=>probe.reduce((n,r)=>n+(known(r[i])?1:0),0)), m=Math.max(0,...s); if(m) col.item=s.indexOf(m); }
  if(col.item<0) col.item=by('item'); if(col.item<0&&at<0) col.item=cols.find((i)=>probe.length&&probe.filter((r)=>/\d/.test(tidy(r[i]))&&/^[\w./-]{3,30}$/.test(tidy(r[i]))&&!(num(r[i])!==null&&num(r[i])<9999)).length>probe.length/2)??-1;
  if(at>=0) for(const k of ['unit','price','total','qty','need','name']) col[k]=by(k);
  else for(const i of cols){ if(i===col.item) continue; const v=probe.map((r)=>r[i]).filter((x)=>tidy(x)); if(!v.length) continue; const n=v.map(num); if(n.filter((x)=>x!==null).length<v.length*.8){ if(col.unit<0&&v.every((x)=>/^(ea|each|bx|box|cs|case|pk)$/i.test(tidy(x)))) col.unit=i; continue; } if(col.qty<0&&n.every((x)=>x===null||Number.isInteger(x))&&!v.some((x)=>/\$/.test(x))) col.qty=i; else if(col.price<0) col.price=i; }
  const names=cols.map((i)=>head[i]||'Column '+String.fromCharCode(65+i%26)); return {at,col,names,body}; }
function lines(L,all){ const c=L.col, out=[]; let skip=0; L.body.forEach((r)=>{ const item=tidy(r[c.item]).replace(/\.0+$/,''), qty=c.qty<0?null:num(r[c.qty]); if(!key(item)||key(item).length<3||/^(sub|grand )?total/i.test(item)){ return; } if(c.qty>=0&&qty===null&&!all){ skip++; return; } let paid=c.price>=0?num(r[c.price]):null; if(paid===null&&c.total>=0&&qty){ const t=num(r[c.total]); if(t) paid=t/qty; } out.push({item,qty,paid:paid>0?paid:null,unit:c.unit>=0?tidy(r[c.unit]):'',name:c.name>=0?tidy(r[c.name]).slice(0,60).trim():'',need:c.need>=0?day(r[c.need]):''}); }); return {out,skip}; }
const why=(e)=>e&&e.message==='old'?'This is an older Excel file. Please save it as .xlsx or CSV and try again.':e&&e.message==='pdf'?'This is a PDF. Please use the Excel or CSV version.':'We could not read this file. Please use an Excel (.xlsx) or CSV file.';
/* units in words. Single items need none. */
const unit=(u)=>{ const k=String(u||'').toLowerCase().replace(/[^a-z]/g,''), W={boxes:/^(bx|bxs|box|boxes)$/,cases:/^(cs|ca|case|cases)$/,packs:/^(pk|pks|pkg|pack|packs)$/,cartons:/^(ct|ctn|carton|cartons)$/,dozen:/^(dz|dzn|dozen)$/}; return Object.keys(W).find((w)=>W[w].test(k))||(/^(ea|each|un|unit|units|pc|pcs|piece|pieces)?$/.test(k)?'':String(u).toUpperCase().slice(0,8)); }, many=(n,u)=>n.toLocaleString('en-US')+(u?' '+(n===1?u.replace(/xes$/,'x').replace(/([a-z])s$/,'$1'):u):'');
return {readFile,layout,lines,why,unit,many};})();

/* item search on the savings page, and the search box on the homepage that opens it */
(function(){
var d=document, B=d.getElementById('pl-b'), KEY='och-px';
function norm(s){ return s.toLowerCase().replace(/[\u2122\u00ae]/g,'').replace(/\u00d7/g,'x').replace(/[“”"']/g,'').replace(/\s+/g,' ').trim(); }
function flat(s){ return norm(s).replace(/[^a-z0-9]/g,''); }
if(!B){ d.querySelectorAll('[data-px]').forEach(function(f){ f.addEventListener('submit',function(e){ e.preventDefault(); var v=f.elements.q.value.trim().slice(0,200); try{ sessionStorage.setItem(KEY,v); }catch(x){} location.href=OCH_ROOT+'savings.html'+(v?'?q='+encodeURIComponent(v):'')+'#items'; }); }); return; }
var R=[].map.call(B.rows,function(r,j){ return {r:r,j:j,i:r.dataset.i,g:r.dataset.g,box:r.dataset.g==='reloads',n:r.cells[1].firstChild.textContent,f:flat(r.dataset.i),t:norm(r.dataset.i+' '+r.dataset.k+' '+r.cells[1].textContent),b:r.querySelector('.pl-a')}; }), IX={},
    q=d.getElementById('pl-q'), n=d.getElementById('pl-n'), m=d.getElementById('pl-m'), k=d.getElementById('pl-k'), kn=d.getElementById('pl-kn'), kg=d.getElementById('pl-kg'), C=d.querySelectorAll('.pl-g button'), F='all', open=false, LIM=12;
R.forEach(function(x){ IX[x.f]=x; });
function hits(v){ var w=norm(v).split(/[\s,;]+/).filter(Boolean); if(!w.length) return R;
  var one=R.filter(function(x){ return w.every(function(y){ return x.t.indexOf(y)>-1||(flat(y).length>2&&x.f.indexOf(flat(y))>-1); }); }); if(one.length||w.length<2) return one;
  var ids=w.map(flat); return R.filter(function(x){ return ids.indexOf(x.f)>-1; }); }
function draw(){ var v=q.value.trim(), h=hits(v).filter(function(x){ return F==='all'||x.g===F; }), cut=!v&&!open&&h.length>LIM; R.forEach(function(x){ x.r.hidden=true; }); h.forEach(function(x,j){ x.r.hidden=cut&&j>=LIM; });
  n.textContent=''; if(h.length) n.textContent=v?h.length+(h.length===1?' item matches “':' items match “')+v+'”':'Showing '+(F==='all'?'our popular items':[].filter.call(C,function(c){ return c.dataset.f===F; })[0].textContent);
  else { n.appendChild(d.createTextNode('No listed item matches “'+v+'.” We may still have it. ')); var a=d.createElement('a'), id=/^[A-Za-z0-9][A-Za-z0-9.\/-]{2,39}$/.test(v)&&/\d/.test(v); a.href=OCH_ROOT+'quote.html'+(id?'?items='+encodeURIComponent(v.toUpperCase()):''); a.textContent='Request a quote'; n.appendChild(a); }
  B.parentNode.hidden=!h.length; m.hidden=!cut; m.textContent='Show all items'; }
function set(v,f){ q.value=v; F=f||'all'; open=false; [].forEach.call(C,function(c){ c.setAttribute('aria-pressed',c.dataset.f===F?'true':'false'); }); draw(); }
function go(){ d.getElementById('items').scrollIntoView({block:'start'}); }

/* your list: the items you use and how many a year. It stays in this browser. */
var W=d.getElementById('cmp'), CB=d.getElementById('cm-b'), CT=d.getElementById('cm-t'), CE=d.getElementById('cm-e'), CS=d.getElementById('cm-s'), UP=d.getElementById('up'), UN=d.getElementById('up-n'), IN=W.querySelector('.cm-g p'), I0=IN.textContent, pick=[], mine={};
function val(s){ var v=parseFloat(String(s).replace(/[,\s]/g,'')); return v>0?v:null; }
function cap(s){ return s.charAt(0).toUpperCase()+s.slice(1); }
function of(x){ return x.box?'boxes':(mine[x.i]||{}).unit||''; }
function year(x){ var y=mine[x.i]||{}; return y.qty?window.ochSheet.many(y.qty,of(x))+' a year':y.mix?y.mix+' a year':''; }
/* our published typical savings. EndoWrist 30 reloads (48630) are quoted, not estimated. */
function estimate(){ var b=0, a=0, skip=false; pick.forEach(function(i){ var x=IX[flat(i)], v=(mine[i]||{}).qty; if(!v) return; if(x.box){ if(/^48630/.test(i)) skip=true; else b+=v; } else if(x.g==='instruments'&&!of(x)) a+=v; });
  var t=Math.round((b*1000+a*200)/100)*100, w=[]; if(b) w.push('$1,000 per box'); if(a) w.push('$200 per instrument');
  CE.hidden=!t; CE.innerHTML=t?'<b>About $'+t.toLocaleString('en-US')+' a year</b><span>What hospitals typically save on '+(b?'da Vinci reloads':'')+(b&&a?' and instruments':a?'da Vinci instruments':'')+' in these quantities, at '+w.join(' and ')+' compared with Intuitive’s price. This is an estimate, not a quote.'+(skip?' EndoWrist 30 reloads are not counted.':'')+'</span>':''; }
function total(){ var w=pick.length+(pick.length===1?' item':' items'); CT.innerHTML='<span>'+w+'</span>'; k.hidden=!pick.length; kn.textContent=w+' added'; CS.innerHTML=''; estimate(); try{ sessionStorage.setItem('och-cmp',JSON.stringify([pick,mine])); }catch(e){} }
function basket(){ W.hidden=!pick.length; R.forEach(function(x){ var on=pick.indexOf(x.i)>-1; if((x.b.getAttribute('aria-pressed')==='true')!==on){ x.b.setAttribute('aria-pressed',on?'true':'false'); x.b.textContent=on?'Added':'Add'; x.b.setAttribute('aria-label',on?'Added: '+x.i+'. Press to take it off your list':'Add '+x.i+' to your list'); } });
  CB.innerHTML=''; pick.forEach(function(i){ var x=IX[flat(i)], y=mine[i]||(mine[i]={}), r=d.createElement('div'), L=x.box?'Boxes of 12 a year':y.unit?cap(y.unit)+' a year':'Quantity a year', a; r.className='cm-r'; r.dataset.i=i;
    r.innerHTML='<div class="cm-i"><b></b><span></span></div><label><span>'+L+'</span><input inputmode="numeric" autocomplete="off" data-n="qty"></label><button type="button" class="cm-d"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
    r.querySelector('.cm-i b').textContent=i; r.querySelector('.cm-i span').textContent=x.n+(y.mix?'. Your report has '+y.mix+'.':''); r.querySelector('.cm-d').setAttribute('aria-label','Remove '+i);
    a=r.querySelector('input'); a.value=y.qty||''; a.setAttribute('aria-label',L+' of '+i); CB.appendChild(r); }); total(); }
CB.addEventListener('input',function(e){ mine[e.target.closest('.cm-r').dataset.i].qty=val(e.target.value); total(); });
CB.addEventListener('click',function(e){ var b=e.target.closest('.cm-d'); if(!b) return; var i=b.closest('.cm-r').dataset.i; pick.splice(pick.indexOf(i),1); delete mine[i]; basket(); (CB.querySelector('.cm-d')||q).focus(); });
d.getElementById('cm-0').addEventListener('click',function(){ pick=[]; mine={}; UN.textContent=''; IN.textContent=I0; UP.value=''; basket(); go(); });
d.getElementById('cm-x').addEventListener('click',function(){
  function text(names){ return 'Please send savings pricing for these items:\n\n'+pick.map(function(i,j){ var x=IX[flat(i)], y=year(x); return (j+1)+'. '+i+(names?', '+x.n:'')+(y?': '+y:''); }).join('\n')+'\n\nThank you,\n'; }
  window.ochSend({subject:'Savings pricing request',text:[text(true),text(false)],paste:'Please send savings pricing for these items:\n\n[Paste your list here]\n\nThank you,\n',what:'list',status:CS}); });
d.getElementById('cm-c').addEventListener('click',function(){ var b=this, L=[['Item number','Product','Unit','Quantity a year'].join('\t')]; pick.forEach(function(i){ var x=IX[flat(i)], y=mine[i]||{}; L.push([i,x.n,x.box?'Box of 12':y.unit?cap(y.unit):'Each',y.qty||y.mix||''].join('\t')); });
  window.ochCopy(L.join('\n')).then(function(ok){ b.textContent=ok?'Copied. Paste it into Excel':'Your browser blocked the copy'; setTimeout(function(){ b.textContent='Copy for Excel'; },2600); }); });
kg.addEventListener('click',function(e){ e.preventDefault(); W.scrollIntoView({block:'start'}); });
if(window.IntersectionObserver) new IntersectionObserver(function(e){ k.classList.toggle('off',e[0].isIntersecting); }).observe(W);

/* read a usage report here in the browser, and match it to the list */
UP.addEventListener('change',function(){ var f=UP.files[0]; if(!f) return; UN.textContent='Reading your report…';
  window.ochSheet.readFile(f).then(function(S){ var best=null; S.forEach(function(s){ var l=window.ochSheet.lines(window.ochSheet.layout(s.rows,function(v){ return !!IX[flat(String(v==null?'':v).replace(/\.0+$/,''))]; })).out, g=l.filter(function(r){ return IX[flat(r.item)]; }); if(!best||g.length>best.g.length) best={g:g,n:l.length}; });
    if(!best||!best.g.length){ UN.innerHTML='We found no items from this list in your report. <a href="'+OCH_ROOT+'quote.html">Send it to us</a> and we will check it.'; return; }
    var a={}; best.g.forEach(function(r){ var x=IX[flat(r.item)], v=r.qty>0?r.qty:0, u=window.ochSheet.unit(r.unit), A=a[x.i]=a[x.i]||{}; if(x.box){ if(/^(ea|each|un|unit)$/i.test(r.unit||'')||(!r.unit&&r.paid&&r.paid<600)) v=v/12; u=''; } A[u]=(A[u]||0)+v; });
    pick=Object.keys(a).sort(function(p,r){ return IX[flat(p)].j-IX[flat(r)].j; }); mine={}; pick.forEach(function(i){ var A=a[i], u=Object.keys(A).filter(function(z){ return A[z]; }), w=function(z){ return Math.round(A[z]*10)/10; };
      mine[i]=u.length>1?{qty:null,mix:u.map(function(z){ return w(z)+' '+(z||'each'); }).join(' and ')}:{qty:u.length?w(u[0]):null,unit:u[0]||''}; });
    basket(); var o=Math.max(0,best.n-best.g.length); UN.innerHTML='We matched '+pick.length+(pick.length===1?' item':' items')+' from your report.'+(o?' '+o+(o===1?' other line is':' other lines are')+' not on this list. <a href="'+OCH_ROOT+'quote.html">Send us the report</a> and we will check '+(o===1?'it.':'them.'):''); IN.innerHTML=UN.innerHTML+' You can change any number.'; W.scrollIntoView({block:'start'}); d.getElementById('cm-h').focus({preventScroll:true}); })
  .catch(function(e){ UN.textContent=window.ochSheet.why(e); }); });

d.querySelectorAll('[data-px]').forEach(function(f){ f.addEventListener('submit',function(e){ e.preventDefault(); set(f.elements.q.value.trim()); go(); }); });
q.addEventListener('input',draw); m.addEventListener('click',function(){ open=true; draw(); });
[].forEach.call(C,function(c){ c.addEventListener('click',function(){ set(q.value,c.dataset.f); }); });
B.addEventListener('click',function(e){ var b=e.target.closest('.pl-a'); if(!b) return; var i=b.closest('tr').dataset.i, j=pick.indexOf(i); if(j<0) pick.push(i); else { pick.splice(j,1); delete mine[i]; } basket(); });
try{ var sv=JSON.parse(sessionStorage.getItem('och-cmp')||'null'); if(sv&&sv[0]&&sv[0].length){ mine=sv[1]||{}; pick=sv[0].filter(function(i){ return IX[flat(i)]; }); basket(); } }catch(x){}
function hash(){ var h=/^#save-(reloads|instruments|ethicon|covidien)$/.exec(location.hash); if(h){ set('',h[1]); setTimeout(go,60); return true; } }
var s=''; try{ s=new URLSearchParams(location.search).get('q')||sessionStorage.getItem(KEY)||''; sessionStorage.removeItem(KEY); }catch(x){}
if(s){ set(s.slice(0,200)); setTimeout(go,60); } else if(!hash()) draw(); window.addEventListener('hashchange',hash);
})();

/* quote, disruption support and contact pages: one box, then the buyer's own email opens filled in */
(function(){
var d=document, f=d.getElementById('qk'); if(!f) return; var t=d.getElementById('qk-t'), s=d.getElementById('qk-s'), I=f.dataset.i?f.dataset.i+'\n\n':'', what=I?'list':'message', up=d.getElementById('qk-u');
/* numbered, so that a list still reads well in an email program that drops line breaks */
function numbered(L){ return L.length>1?L.map(function(x,i){ return (i+1)+'. '+x; }).join('\n'):L[0]; }
function fit(){ t.style.height='auto'; t.style.height=Math.min(440,Math.max(t.offsetHeight,t.scrollHeight+4))+'px'; }
function tell(b,x){ s.innerHTML='<b>'+b+'</b>'+(x||''); }
/* a link can bring the items: ?items=ABC123:10,DEF456:6&need=2027-01-15 */
(function(){ if(t.value||!/[?&]items=/.test(location.search)) return; var P=new URLSearchParams(location.search), need=P.get('need')||'', L=(P.get('items')||'').split(',').map(function(x){ return /^\s*([A-Za-z0-9][A-Za-z0-9.\/-]{1,39})(?::(\d{1,5}))?\s*$/.exec(x); }).filter(Boolean).slice(0,200); if(!L.length) return;
  t.value=numbered(L.map(function(m){ var i=m[1].toUpperCase(), n=+m[2]; return i+(n?', '+window.ochSheet.many(n,window.ochBox(i)?'boxes':''):''); }))+(/^\d{4}-\d{2}-\d{2}$/.test(need)&&!isNaN(Date.parse(need))?'\n\nNeeded by '+new Date(need+'T12:00').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'');
  fit(); tell('Your items are filled in.',' Check them, then press the button to open your email. Leave out patient information.'); })();
/* a backorder list: item, product, quantity and need-by date are read here in the browser and written into the box */
var file=up?(d.querySelector('.qk-up small a')||{}).outerHTML||'':'';
if(up) up.addEventListener('change',function(){ var F=up.files[0]; if(!F) return; tell('Reading your list…');
  window.ochSheet.readFile(F).then(function(S){ var L=S.map(function(x){ return window.ochSheet.lines(window.ochSheet.layout(x.rows,null,true),true).out; }).sort(function(a,b){ return b.length-a.length; })[0]||[], one={}, out=[];
    L.forEach(function(r){ if(!/\d/.test(r.item)||!/^[\w.\/&+ -]{3,40}$/.test(r.item)||r.qty<0||r.qty===0) return; var u=/^(ea|each)$/i.test(r.unit||'')?'each':window.ochSheet.unit(r.unit), key=r.item.toUpperCase()+'|'+u+'|'+(r.need||''); if(one[key]){ if(r.qty) one[key].qty=(one[key].qty||0)+r.qty; return; } out.push(one[key]={item:r.item,name:r.name,qty:r.qty,unit:u,need:r.need}); });
    if(!out.length) return tell('We could not find item numbers in this file.',' Type or paste them here, or '+file+'.');
    if(out.length>200) return tell('Your list has '+out.length+' items.',' Please '+file+' and we work from it.');
    t.value=numbered(out.map(function(r){ return r.item+(r.name?', '+r.name:'')+(r.qty?', '+window.ochSheet.many(r.qty,r.unit):'')+(r.need?', by '+r.need:''); })); fit();
    var nq=out.filter(function(r){ return !r.qty; }).length, nd=out.every(function(r){ return !r.need; }); tell('We filled in '+out.length+(out.length===1?' item':' items')+' from your list.',(nq?' '+(nq===out.length?'Add the quantities':'Add the missing quantities')+(nd?' and your need-by date.':'.'):nd?' Add your need-by date.':'')+' Check the list, then press the button.'); t.focus({preventScroll:true}); t.setSelectionRange(0,0); t.scrollTop=0; })
  .catch(function(e){ tell(window.ochSheet.why(e)); }).then(function(){ up.value=''; }); });
f.addEventListener('submit',function(e){ e.preventDefault(); var v=t.value.trim();
  if(!v){ tell(I?'Please tell us the item you need.':'Please write your message first.'); t.focus(); return; }
  if(/\b(mrn|medical record (number|no)|patient('s)? name|patient id|date of birth|dob)\b/i.test(v)){ tell('Please take out the patient information first.'); t.focus(); return; }
  window.ochSend({subject:f.dataset.s,text:[I+v+'\n\nThank you,\n'],paste:I+'[Paste your '+what+' here]\n\nThank you,\n',what:what,status:s}); });
})();


/* advisor videos open over the page, with captions where we have them */
(function(){
var d=document, box; if(!d.querySelector('a[data-vid]')||!window.HTMLDialogElement) return;
function open(a){
  if(!box){ box=d.createElement('dialog'); box.className='vd'; box.innerHTML='<button type="button" class="vd-x" aria-label="Close the video"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><video controls playsinline></video>'; d.body.appendChild(box);
    box.addEventListener('click',function(e){ if(e.target===box||e.target.closest('.vd-x')) box.close(); });
    box.addEventListener('close',function(){ var v=box.querySelector('video'); v.pause(); v.removeAttribute('src'); v.innerHTML=''; v.load(); }); }
  var v=box.querySelector('video'), u=a.getAttribute('href'), t; box.classList.toggle('tall',a.hasAttribute('data-tall')); box.setAttribute('aria-label','Video: '+a.getAttribute('data-vid')); v.poster=u.replace('.mp4','.jpg'); v.innerHTML='';
  if(a.hasAttribute('data-cc')){ t=d.createElement('track'); t.kind='captions'; t.srclang='en'; t.label='English'; t.src=u.replace('.mp4','.vtt'); t.default=true; v.appendChild(t); }
  v.src=u; box.showModal(); var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
d.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a[data-vid]'); if(a){ e.preventDefault(); open(a); } });
})();
