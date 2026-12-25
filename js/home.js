/* Homepage: story picture and rolling numbers. */
(function(){var s=document.querySelector('.s2 ol');if(!s||!window.IntersectionObserver)return;var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){s.classList.add('go2');o.disconnect();}},{threshold:.15});o.observe(s);})();
(function(){
  function setup(root,style){
    var bs=[].slice.call(root.querySelectorAll('.xn-g b')); if(!bs.length) return;
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var items=bs.map(function(b,k){
      var sup=b.querySelector('sup'), txt=b.firstChild.textContent.trim(), dl=k*.28;
      var sr=document.createElement('span'); sr.className='sr'; sr.textContent=txt+'+'; b.insertBefore(sr,b.firstChild);
      b.removeChild(sr.nextSibling); var n=document.createElement('span'); n.setAttribute('aria-hidden','true'); b.insertBefore(n,sup); sup.setAttribute('aria-hidden','true');
      b.classList.add('nw'); b.style.setProperty('--dl',dl+'s'); return {b:b,n:n,txt:txt,dl:dl,run:0};
    });
    function roll(it){
      var pre=it.txt.replace(/[\d,]+/,''), v=+it.txt.replace(/\D/g,''), N=String(v).length, cols=[], strip='';
      for(var q=0;q<=10;q++) strip+='<u>'+(q%10)+'</u>';
      it.n.className='nv-c'; it.n.innerHTML='<i>'+it.txt+'</i><span class="nv-n"></span>'; var row=it.n.lastChild;
      if(pre){ var e0=document.createElement('span'); e0.className='nv-s'; e0.textContent=pre; row.appendChild(e0); }
      String(v).split('').forEach(function(c,k){
        var p=N-1-k, e=document.createElement('span'); e.className='nv-d'; e.innerHTML='<i>'+c+'</i><span>'+strip+'</span>'; row.appendChild(e);
        var cm=null; if(p&&p%3===0){ cm=document.createElement('span'); cm.className='nv-s'; cm.textContent=','; row.appendChild(cm); }
        cols.push({e:e,s:e.lastChild,p:p,c:cm});
      });
      function draw(x){ cols.forEach(function(o){ var P=Math.pow(10,o.p), w=Math.floor(x/P+1e-9), r=Math.max(0,x-w*P-(P-1)), on=o.p===0||w>0||r>0;
          o.e.style.display=on?'':'none'; if(o.c) o.c.style.display=on?'':'none'; if(!on) return;
          o.s.firstChild.style.opacity=(o.p&&w===0)?0:1; o.s.style.transform='translate(-50%,'+(-(w%10+r))+'em)'; }); }
      draw(0);
      return {start:function(){ var d=2.4, id=it.run, t0=performance.now()+it.dl*1000; it.b.style.setProperty('--t',d+'s'); it.b.classList.add('mv');
        (function f(t){ if(id!==it.run) return; var p=Math.max(0,Math.min(1,(t-t0)/(d*1000))), e=1-Math.pow(1-p,3.4); draw(p<1?v*e:v); if(p<1) requestAnimationFrame(f); else it.b.classList.remove('mv'); })(performance.now()); return d; }};
    }
    function count(it){
      var pre=it.txt.replace(/[\d,]+/,''), v=+it.txt.replace(/\D/g,''); it.n.className='nv-c'; it.n.innerHTML='<i>'+it.txt+'</i><span>'+pre+'0</span>'; var s=it.n.lastChild;
      return {start:function(){ var d=2, id=it.run, t0=performance.now()+it.dl*1000; it.b.style.setProperty('--t',d+'s');
        (function f(t){ if(id!==it.run) return; var p=Math.max(0,Math.min(1,(t-t0)/(d*1000))), e=1-Math.pow(1-p,4); s.textContent=p<1?pre+Math.floor(v*e).toLocaleString('en-US'):it.txt; if(p<1) requestAnimationFrame(f); })(performance.now()); return d; }};
    }
    function play(){ items.forEach(function(it){ it.run++; clearTimeout(it.tm); it.b.classList.remove('go','done'); var a=(style==='count'?count:roll)(it); void it.b.offsetWidth; it.b.classList.add('go'); var d=a.start(); it.tm=setTimeout(function(){ it.b.classList.add('done'); },(d+it.dl)*1000-120); }); }
    items.forEach(function(it){ (style==='count'?count:roll)(it); });
    if(window.IntersectionObserver){ var o=new IntersectionObserver(function(e){ if(e[0].isIntersecting){ o.disconnect(); setTimeout(play,150); } },{threshold:.55}); o.observe(root.querySelector('.xn-g')); } else play();
    return play;
  }
  window.ochNums=setup;
})();

(function(){var s=document.querySelector('section.xn');if(s)ochNums(s,'roll');})();
