/* Insight pages: shows the YouTube video when its ID is in videos.js. */
(function(){
  var d=document, $=function(i){return d.getElementById(i);};
  var V=window.OCH_VIDEOS||{};
  Object.keys(V).forEach(function(k){ var id=String(V[k]||'').trim(), p=$('post-'+k), box=p&&p.querySelector('.po-ph'); if(!box||!/^[\w-]{11}$/.test(id)) return;
    var w=d.createElement('div'), f=d.createElement('iframe'); w.className='po-yt'; f.loading='lazy'; f.src='https://www.youtube-nocookie.com/embed/'+id+'?rel=0'; f.title=p.getAttribute('data-title'); f.allow='accelerometer; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen=true; w.appendChild(f); box.parentNode.replaceChild(w,box); });
})();
