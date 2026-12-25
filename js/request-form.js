/* Request window, contact form and disruption form. */
(function(){
  var d=document, $=function(i){return d.getElementById(i);};
  /* Request form. This static version has no server, so it opens a pre-filled email.
     To send from the page instead, put the address of a form service that accepts this JSON here, for example '/api/request' on the Cloudflare Worker. */
  var ENDPOINT='';
  var MODES={
    general:{to:'helen@omnichannelhealth.com',title:'Contact us',subject:'Website message',sub:''},
    savings:{title:'Request surgical savings pricing',to:'helen@omnichannelhealth.com',subject:'Surgical savings pricing request',sub:'Choose the pricing file you want. We email it to you so you can compare it with what you pay today.'},
    excess:{title:'Send us your list',to:'helen@omnichannelhealth.com',subject:'Excess inventory list',sub:'Tell us who you are and what you want to clear. We reply by email, and you can send your list then.'},
    sourcing:{title:'Request a sourcing quote',to:'sourcing@omnichannelhealth.com',subject:'Sourcing quote request',sub:'Tell us the backordered OEM item you are struggling to find. This request goes to our sourcing team. We check for the exact OEM product and reply with a quote.'}
  };
  var FILES={davinci:'da Vinci stapler reloads and instruments pricing',winning:'Winning SKUs: Covidien / Medtronic and Ethicon pricing',availability:'Product availability list'};
  var dlg=$('rq'), form=$('rq-form'), done=$('rq-done'), mode='savings', last='', acc=false, xm='', xf='', xo=null;
  [['cf-file'],['pf-file']].forEach(function(p){ var el=$(p[0]); if(!el) return; var n=$(p[0]+'-n'), h=n.textContent; el.addEventListener('change',function(){ n.textContent=el.files[0]?el.files[0].name:h; }); el.clr=function(){ el.value=''; n.textContent=h; }; });
  function fname(i){ var f=$(i).files[0]; return f?f.name:''; }
  function setMode(m){
    mode=MODES[m]?m:(m==='find'?'sourcing':'savings'); var c=MODES[mode], src=mode==='sourcing';
    $('rq-title').textContent=c.title; $('rq-go').textContent=mode==='excess'?c.title:src?'Request OEM disruption support':'Request OEM surgical savings'; $('rq-sub').textContent=c.sub;
    $('rq-tag').hidden=!src; $('rq-files').hidden=mode!=='savings'; $('rq-err').hidden=true;
    [].forEach.call(form.querySelectorAll('.rq-src'),function(el){ el.hidden=!src; });
    $('rq-item').required=src;
    $('rq-item-l').textContent=src?'OEM item SKU number':(mode==='excess'?'What you want to clear (optional)':'Items you want quoted (optional)');
    [$('rq-addr'),$('rq-addr2')].forEach(function(a){ a.textContent=c.to; a.href='mailto:'+c.to; });
  }
  function open(m,f){
    xm=xf=''; xo=null; form.reset(); setMode(m); $('rq-f1').checked=f==='davinci'; $('rq-f2').checked=f==='winning'; $('rq-f4').checked=f==='availability'; acc=!!f; if(acc){ $('rq-title').textContent='Request access'; $('rq-go').textContent=f==='availability'?'Request OEM disruption support':'Request OEM surgical savings'; $('rq-sub').textContent='Tell us who you are and which file you want. We send you access.'; } form.hidden=false; done.hidden=true; $('rq-ok').hidden=true; $('rq-go').disabled=false;
    if(dlg.showModal){ if(!dlg.open) dlg.showModal(); } else { dlg.setAttribute('open',''); }
    $('rq-name').focus();
  }
  function close(){ if(dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  d.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-form]');
    if(b){ e.preventDefault(); open(b.getAttribute('data-form'), b.getAttribute('data-file')); }
  });
  $('rq-x').addEventListener('click',close);
  var cf=$('cf'); if(cf) cf.addEventListener('submit',function(e){ e.preventDefault(); if(!$('cf-f1').checked&&!$('cf-f2').checked&&!$('cf-f3').checked){ $('cf-err').hidden=false; return; } $('cf-err').hidden=true;
    var f1=$('cf-f1').checked, f2=$('cf-f2').checked, v={name:$('cf-name').value,hospital:$('cf-hospital').value,email:$('cf-email').value,phone:$('cf-phone').value,item:$('cf-item').value};
    var msg=$('cf-msg').value.trim(), file=fname('cf-file'), fo=$('cf-file').files[0]||null;
    open(f1||f2?'savings':'general'); xm=msg; xf=file; xo=fo; $('rq-f1').checked=f1; $('rq-f2').checked=f2; for(var k in v) $('rq-'+k).value=v[k];
    if(form.requestSubmit) form.requestSubmit(); });
  function cfGo(){ $('cf').querySelector('[type=submit]').textContent=$('cf-f3').checked&&!$('cf-f1').checked&&!$('cf-f2').checked?'Send your question':'Request OEM surgical savings'; }
  if(cf) ['cf-f1','cf-f2','cf-f3'].forEach(function(i){ $(i).addEventListener('change',function(){ $('cf-err').hidden=true; cfGo(); }); });
  if($('pf')) (function(){
  var pf=$('pf'), rowsEl=$('pf-rows'), MAXR=20, HINT=$('pf-h').textContent;
  function cells(r){ return [].slice.call(r.querySelectorAll('input')); }
  function rows(){ return [].slice.call(rowsEl.children); }
  function addRow(vals){ var n=rows().length; if(n>=MAXR) return null; var r=d.createElement('div'); r.className='pf-r x';
    ['Item '+(n+1)+', OEM item SKU number','Item '+(n+1)+', quantity','Item '+(n+1)+', need-by date'].forEach(function(l,k){ var b=d.createElement('div'), i=d.createElement('input'); i.type='text'; i.autocomplete='off'; i.setAttribute('aria-label',l); i.placeholder=['Item number','Qty','Need by'][k]; if(vals) i.value=vals[k]||''; b.appendChild(i); r.appendChild(b); });
    rowsEl.appendChild(r); $('pf-add').hidden=n+1>=MAXR; return r; }
  function resetRows(){ rows().slice(1).forEach(function(r){ rowsEl.removeChild(r); }); cells(rows()[0]).forEach(function(i){ i.value=''; }); $('pf-add').hidden=false; $('pf-h').textContent=HINT; }
  $('pf-add').addEventListener('click',function(){ var r=addRow(); if(r) cells(r)[0].focus(); });
  rowsEl.addEventListener('paste',function(e){ var x=(e.clipboardData||window.clipboardData).getData('text'); if(!/[\r\n\t]/.test(x.trim())) return; e.preventDefault();
    var L=x.split(/\r?\n/).map(function(l){ return l.split('\t').map(function(c){ return c.trim().slice(0,60); }); }).filter(function(l){ return l[0]; });
    if(L.length&&/^(item|sku|part|mfr|product|catalog)\b/i.test(L[0][0])&&!/\d/.test(L[0][0])) L.shift();
    var R=rows(), at=R.indexOf(e.target.closest('.pf-r')), put=0;
    L.forEach(function(l,k){ var r=rows()[at+k]||addRow(); if(!r) return; cells(r).forEach(function(i,c){ if(l[c]) i.value=l[c]; }); put++; });
    $('pf-h').textContent=put+(put===1?' item':' items')+' added.'+(put<L.length?' The form holds '+MAXR+'. For a longer list, email sourcing@omnichannelhealth.com.':' Check the quantities and dates, then request your quote.'); });
  pf.addEventListener('submit',function(e){ e.preventDefault();
    var all=rows().map(function(r){ return cells(r).map(function(i){ return i.value.trim(); }); }).filter(function(v){ return v[0]; }), one=all.length<2;
    var f=all[0]||cells(rows()[0]).map(function(i){ return i.value.trim(); }); var file=fname('pf-file'), fo=$('pf-file').files[0]||null; resetRows(); $('pf-file').clr(); open('sourcing'); xf=file; xo=fo;
    $('rq-item').value=one?(f[0]||(file?'See the attached list: '+file:'')):all.map(function(v,k){ return (k+1)+') '+v[0]+(v[1]?', qty '+v[1]:'')+(v[2]?', need by '+v[2]:''); }).join('; ');
    if(one){ $('rq-qty').value=f[1]; $('rq-need').value=f[2]; } else [].forEach.call(form.querySelectorAll('.rq-src'),function(el){ el.hidden=true; }); });
  })();
  if($('c-go')) $('c-go').addEventListener('click',function(){ var b=+$('c-box').value||0, i=+$('c-ins').value||0, w=[]; if(b) w.push(b.toLocaleString('en-US')+' boxes of da Vinci reloads a year'); if(i) w.push(i.toLocaleString('en-US')+' da Vinci instruments a year'); open('savings'); $('rq-f1').checked=true; $('rq-item').value=w.join(', '); });
  $('rq-close2').addEventListener('click',close); $('rq-ok-x').addEventListener('click',close);
  dlg.addEventListener('click',function(e){ if(e.target===dlg) close(); });
  [$('rq-f1'),$('rq-f2'),$('rq-f4')].forEach(function(x){ x.addEventListener('change',function(){ $('rq-err').hidden=true; }); });
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.checkValidity()){ form.reportValidity(); return; }
    var c=MODES[mode], val=function(i){ return $(i).value.trim(); };
    var lines=[], subj=c.subject;
    if(mode==='savings'){
      var want=[]; if($('rq-f1').checked) want.push(FILES.davinci); if($('rq-f2').checked) want.push(FILES.winning); if($('rq-f4').checked) want.push(FILES.availability);
      if(!want.length){ $('rq-err').hidden=false; $('rq-f1').focus(); return; }
      lines.push(acc?'Request type: File access':'Request type: Surgical savings pricing'); if(acc) subj='File access request'; want.forEach(function(w){ lines.push('File requested: '+w); });
      subj+=': '+val('rq-hospital');
    } else if(mode==='excess'){
      lines.push('Request type: Excess inventory list'); subj+=': '+val('rq-hospital');
    } else {
      lines.push(mode==='general'?'Request type: Question or message':'Request type: Sourcing quote for a backordered or hard-to-find OEM item');
      subj+=': '+val('rq-item');
    }
    lines.push('Name: '+val('rq-name'),'Hospital: '+val('rq-hospital'),'Email: '+val('rq-email'),'Phone: '+val('rq-phone'));
    if(val('rq-item')) lines.push((mode==='sourcing'?'OEM item SKU number: ':mode==='excess'?'Inventory to clear: ':'Items to quote: ')+val('rq-item'));
    if(mode==='sourcing'){ if(val('rq-qty')) lines.push('Quantity needed: '+val('rq-qty')); if(val('rq-need')) lines.push('Need-by date: '+val('rq-need')); }
    if(xm) lines.push('Message: '+xm); if(xf) lines.push('List to attach: '+xf);
    $('rq-att').hidden=!xf; $('rq-att-n').textContent=xf;
    last=lines.join('\n');
    var url='mailto:'+c.to+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(last), fo=xo, sentF=xf, fromCf=!!(cf&&d.body.getAttribute('data-view')==='contact');
    var data={mode:mode,access:acc,files:mode==='savings'?[$('rq-f1').checked&&'davinci',$('rq-f2').checked&&'winning',$('rq-f4').checked&&'availability'].filter(Boolean):[],
      name:val('rq-name'),hospital:val('rq-hospital'),email:val('rq-email'),phone:val('rq-phone'),item:val('rq-item'),quantity:val('rq-qty'),need_by:val('rq-need'),message:xm,company_url:$('rq-hp').value};
    if(!ENDPOINT){ byEmail(); return; }
    var go=$('rq-go'), label=go.textContent; go.disabled=true; go.textContent='Sending…';
    function byEmail(){
      $('rq-again').href=url; $('rq-pre').textContent='To: '+c.to+'\n'+last; $('rq-copy').textContent='Copy request';
      form.hidden=true; done.hidden=false; $('rq-done-t').focus();
      try{ $('rq-again').click(); }catch(err){}
    }
    function read(){ return new Promise(function(ok,no){ if(!fo) return ok(); if(fo.size>2.5*1024*1024||!/\.(xlsx|xls|csv|pdf|docx|doc|txt)$/i.test(fo.name)) return no(new Error('file'));
      var r=new FileReader(); r.onerror=no; r.onload=function(){ data.file={name:fo.name,data:String(r.result).split(',')[1]||''}; ok(); }; r.readAsDataURL(fo); }); }
    var ctl=window.AbortController?new AbortController():null, tm=setTimeout(function(){ if(ctl) ctl.abort(); },fo?45000:15000);
    read().then(function(){ return fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:ctl?ctl.signal:undefined}); })
      .then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
      .then(function(r){ if(!r.ok) throw new Error('not sent'); $('rq-ok-to').textContent=c.to; $('rq-ok-em').textContent=data.email; $('rq-ok-f').hidden=!fo; $('rq-ok-fn').textContent=sentF; form.reset(); xm=xf=''; xo=null; form.hidden=true; $('rq-ok').hidden=false; $('rq-ok-t').focus(); if(fromCf){ cf.reset(); $('cf-file').clr(); cfGo(); } })
      .catch(byEmail)
      .then(function(){ clearTimeout(tm); go.disabled=false; go.textContent=label; });
  });
  $('rq-copy').addEventListener('click',function(){
    var b=this, t=$('rq-pre').textContent;
    try{ navigator.clipboard.writeText(t).then(function(){ b.textContent='Copied'; },function(){ b.textContent='Select the text above to copy'; }); }
    catch(err){ b.textContent='Select the text above to copy'; }
  });
})();
