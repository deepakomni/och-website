/* Savings calculator. */
{
const $=i=>document.getElementById(i),usd=n=>'$'+n.toLocaleString('en-US');
const PAGE=/^http/.test(location.protocol)?location.href.split(/[?#]/)[0]:'https://omnichannelhealth.com/savings.html';
const val=i=>Math.max(0,Math.min(5000,Math.round(+$(i).value||0)));
const mailEst=(b,n,v1,v2)=>{const L=['Estimated savings a year: '+usd(v1+v2)+(v1+v2?'+':''),''];if(b)L.push(b.toLocaleString('en-US')+' boxes of da Vinci stapler reloads a year: '+usd(v1));if(n)L.push(n.toLocaleString('en-US')+' da Vinci instruments (arms) a year: '+usd(v2));L.push('','An estimate at OmniChannel Health\'s typical savings of $1,000 per box and $200 per instrument. A quote gives the actual pricing.','','See the estimate and request pricing: '+PAGE+'?boxes='+b+'&arms='+n,'','Helen Brann, CMRP, VP of Supply Chain Operations','helen@omnichannelhealth.com','(845) 738-8003');$('c-mail').href='mailto:?subject='+encodeURIComponent('da Vinci savings estimate from OmniChannel Health')+'&body='+encodeURIComponent(L.join('\n'))};
try{const q=new URLSearchParams(location.search);for(const[k,i]of[['boxes','c-box'],['arms','c-ins']]){const x=parseInt(q.get(k),10);if(x>=0&&x<=5000){$(i).value=x;$(i+'-r').value=x}}}catch(e){}
const calc=()=>{const b=val('c-box'),n=val('c-ins'),v1=b*1000,v2=n*200,m=Math.max(v1,v2,1);mailEst(b,n,v1,v2);$('c-tot').textContent=usd(v1+v2)+(v1+v2?'+':'');$('c-v1').textContent=usd(v1);$('c-v2').textContent=usd(v2);$('c-b1').style.width=v1/m*100+'%';$('c-b2').style.width=v2/m*100+'%';for(const i of['c-box-r','c-ins-r'])$(i).style.setProperty('--p',$(i).value/10+'%');};
for(const i of['c-box','c-ins']){$(i).addEventListener('input',()=>{$(i+'-r').value=val(i);calc()});$(i).addEventListener('change',()=>{$(i).value=val(i)});$(i+'-r').addEventListener('input',()=>{$(i).value=$(i+'-r').value;calc()})}
calc();
}
