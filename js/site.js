/* Shared by every page: menu, sticky bar, scroll effects, jump buttons, copy link, videos. */
(function(){var y=document.getElementById('yr'),n=new Date().getFullYear();if(y&&n>2026)y.textContent=n;})();
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.vid-f[data-yt]');if(!b)return;var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.getAttribute('data-yt'))+'?autoplay=1&rel=0';f.title=b.getAttribute('aria-label')||'Video';f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;var w=document.createElement('div');w.className='vid-f';w.appendChild(f);b.parentNode.replaceChild(w,b);});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.bio-t');if(!b)return;var p=b.parentNode,o=p.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Hide bio':'Read bio';});

/* Menu */
(function(){
  var d=document, menu=d.getElementById('menu'), back=d.getElementById('back'), from=null, btns=[].slice.call(d.querySelectorAll('.menub'));
  function paint(){
    var open=!menu.hidden;
    btns.forEach(function(b){ b.setAttribute('aria-expanded',open); b.querySelector('path').setAttribute('d',open?'M6 6l12 12M18 6L6 18':'M4 7h16M4 12h16M4 17h16'); });
    back.hidden=from===null||open;
  }
  function toggle(show){ menu.hidden=!show; paint(); }
  btns.forEach(function(b){ b.addEventListener('click',function(){ menu.querySelector('.navpanel').style.top=Math.round(b.getBoundingClientRect().bottom+10)+'px'; toggle(menu.hidden); }); });
  d.getElementById('menu-bg').addEventListener('click',function(){ toggle(false); });
  d.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!menu.hidden) toggle(false); });
  d.getElementById('back-btn').addEventListener('click',function(){ window.scrollTo({top:from,behavior:'smooth'}); from=null; paint(); });
  /* Links to a section of the page you are on: scroll there and offer a way back */
  d.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-nav]'); if(!a||e.metaKey||e.ctrlKey||e.shiftKey) return;
    var h=a.getAttribute('href'), el=h.charAt(0)==='#'&&d.getElementById(h.slice(1));
    if(!el){ toggle(false); return; }
    e.preventDefault(); from=window.pageYOffset; toggle(false);
    el.scrollIntoView({behavior:'smooth',block:'start'}); try{ history.replaceState(null,'',h); }catch(x){}
  });
})();

/* Sticky bar and reveal on scroll */
(function(){
  var d=document, reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function all(sel,root){return [].slice.call((root||d).querySelectorAll(sel));}
  try{
    var cbar=d.getElementById('cbar'), hdr=d.getElementById('hdr'), pars=all('.wm'), tick=false;
    function onScroll(){
      var y=window.pageYOffset||d.documentElement.scrollTop||0;
      cbar.classList.toggle('show', y>(hdr?hdr.offsetHeight:170)+30);
      tick=false;
    }
    window.addEventListener('scroll',function(){ if(!tick){ tick=true; window.requestAnimationFrame(onScroll); } },{passive:true});
    onScroll();
    if(reduce){ all('animateMotion').forEach(function(a){ a.parentNode.removeChild(a); }); }
    var rvs=all('.rv');
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
      },{rootMargin:'0px 0px -6% 0px',threshold:.06});
      var started=false, start=function(){ if(started) return; started=true; rvs.forEach(function(el){ io.observe(el); }); };
      window.setTimeout(start, 80);
    } else { rvs.forEach(function(el){ el.classList.add('in'); }); }
  }catch(err){ all('.rv').forEach(function(el){ el.classList.add('in'); }); }
})();

/* Jump buttons, copy link, video play buttons */
(function(){
  var d=document, $=function(i){return d.getElementById(i);};
  d.addEventListener('click',function(e){
    var c=e.target.closest&&e.target.closest('[data-copy]');
    if(c){ var u=location.href.split('#')[0]; try{ navigator.clipboard.writeText(u).then(function(){ c.textContent='Link copied'; }); }catch(x){ c.textContent=u; } return; }
    var j=e.target.closest&&e.target.closest('[data-jump]'), t=j&&$(j.getAttribute('data-jump')); if(t) t.scrollIntoView({behavior:'smooth',block:'start'});
  });
  [].forEach.call(d.querySelectorAll('[data-qj]'),function(b){ b.addEventListener('click',function(){ $(b.getAttribute('data-qj')).scrollIntoView({block:'start'}); }); });
  [].forEach.call(d.querySelectorAll('.vplay'),function(b){ b.addEventListener('click',function(){ var v=b.parentNode.querySelector('video'); v.controls=true; b.hidden=true; v.play(); }); });
  /* Quality page: mark the topic you are reading */
  var qc=[].slice.call(d.querySelectorAll('.qa-sec .chips .chip')), qt=false; if(!qc.length) return;
  function qspy(){ qt=false; var on=null; qc.forEach(function(c){ var s=$(c.getAttribute('data-jump')); if(s&&s.getBoundingClientRect().top<innerHeight*.45) on=c; }); qc.forEach(function(c){ c.classList.toggle('on',c===on); }); }
  window.addEventListener('scroll',function(){ if(!qt){ qt=true; window.requestAnimationFrame(qspy); } },{passive:true});
})();

/* Mark the current menu item */
(function(){var d=document;if(!d.body.getAttribute('data-view'))d.body.setAttribute('data-view','home');
var map={story:'goStory','sec-save':'goSave','sec-find':'goSourcing','sec-why':'goTeam','sec-quality':'goQuality'},ids=Object.keys(map),t=0;
function spy(){t=0;var cur='';if(d.body.getAttribute('data-view')==='home'){ids.forEach(function(id){var el=d.getElementById(id);var r=el&&el.getBoundingClientRect();if(r&&r.top<innerHeight*0.4&&r.bottom>innerHeight*0.4)cur=map[id];});}
var V={tools:'goSave',find:'goSourcing',faq:'goFaq',contact:'goContact',media:'goMedia'};cur=cur||V[d.body.getAttribute('data-view')]||'';
[].forEach.call(d.querySelectorAll('.nv[data-nav],.navi[data-nav]'),function(b){b.classList.toggle('cur',b.getAttribute('data-nav')===cur);});}
addEventListener('scroll',function(){if(!t)t=setTimeout(spy,120);},{passive:true});addEventListener('hashchange',function(){setTimeout(spy,200);});spy();})();
