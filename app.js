{
const $=i=>document.getElementById(i);
function bars(r,s){const m=Math.max(r.rev,r.out),x=r.R,z=i=>x[i]||0,sum=a=>a.reduce((p,c)=>p+z(c),0);
const nw=z('vat')+z('co2')+z('wlth')+z('ftt');
const I=[['Income tax',2845.5+sum(['inc','gain','itn','it22','e50','e75','dth','niit','car','ret'])],['Payroll taxes',1746.8+sum(['ss','hi','capn','capb','slg'])],['Corporate',381.4+sum(['corp','fgn'])],['Tariffs',173.2+z('tar')]];
I.push(['Other',r.rev-nw-I.reduce((a,c)=>a+c[1],0)]);if(nw>0)I.push(['New taxes',nw,'n']);
if(r.def>0)I.push(['Gap',r.def,'g']);const O=[...r.seg];if(r.def<0)O.push(['Surplus',-r.def,'g']);
const h=a=>a.map(([n,v,c])=>{const w=Math.max(0,v)/m*100;return`<span class="${c||''}" style="width:${w}%" title="${n}: ${B(v)}">${w/100*$('bi').clientWidth>n.length*6.3+13?`${n}<b>${B(v).replace(' trillion','T').replace(' billion','B')}</b>`:''}</span>`}).join('');
$('bi').innerHTML=h(I);$('bo').innerHTML=h(O)}
let S=fresh(),H=[];
try{const o=JSON.parse(localStorage.getItem('fedbal1'));if(o&&o.sl)S=Object.assign(fresh(),o)}catch(e){}
const lev=(id,n,min,max,st,h)=>`<div class="lv"><label class="t" for="${id}"><span>${n}</span><output id="${id}-v"></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${st}"><div class="seg s"><span class="m" id="${id}-h">${h}</span><span class="e" id="${id}-e" style="padding-left:12px"></span></div></div>`;
$('tax').innerHTML=TAX.map(t=>lev(t.id,t.n,t.min,t.max,t.st,'')).join('');
$('spend').innerHTML=SP.map(c=>lev(c.id,c.n,c.lo,c.hi,1,c.h)).join('');
$('pol').innerHTML=PG.map(([n,a])=>`<div><h3 style="margin-top:0">${n}</h3>${a.map(x=>`<label class="tg"><input type="checkbox" id="${x[0]}"><span>${x[1]}${x[2]?`<i class="s m">${x[2]}</i>`:''}</span><span class="e s" id="${x[0]}-e"></span></label>`).join('')}</div>`).join('');
function draw(){const r=run(S),q=S.dyn?S.str/100:0;
const goal=S.goal==='0'?0:S.goal==='p'?INT:GDP*.03,left=r.def-goal,pct=(r.def/GDP*100);
$('big').textContent=Math.abs(r.def)<.5?'Balanced':r.def>0?B(r.def)+' deficit':B(r.def)+' surplus';
$('sub').innerHTML=(left>.5?B(left)+' to go':'Goal met')+` · ${Math.abs(pct).toFixed(1)}% of GDP<i style="font-style:normal"> · started at $1.99 trillion</i>`;
$('ti').textContent=B(r.rev);$('to').textContent=B(r.out);bars(r,S);
for(const t of TAX){const v=S.sl[t.id]??t.v;$(t.id).value=v;$(t.id+'-v').textContent=show(t,v);$(t.id).setAttribute('aria-valuetext',show(t,v));$(t.id+'-h').textContent=t.h(v);$(t.id+'-e').textContent=eff(r.R[t.id]||0)}
for(const c of SP){const v=S.sl[c.id]||0,w=v?(v>0?'+':'−')+Math.abs(v)+'%':'No change';$(c.id).value=v;$(c.id+'-v').textContent=w;$(c.id).setAttribute('aria-valuetext',w);$(c.id+'-e').textContent=v?eff(r.R[c.id]):''}
for(const p of Object.values(P)){$(p.id).checked=!!S.tg[p.id];$(p.id+'-e').textContent=p.t==='vat'?'':eff(r.R[p.id]??p.a*(1-p.d*q)*(p.g==='cap'?(S.sl.ss??12.4)/12.4:1))}
document.querySelectorAll('[data-goal]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.goal===S.goal));
document.querySelectorAll('[data-dyn]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.dyn===S.dyn));
$('dy').hidden=!S.dyn;$('str').value=S.str;$('stro').textContent=S.str+'%';$('undo').disabled=!H.length;
const base=S.dyn?run({...S,dyn:0}).rev-r.rev:0;$('gdp').textContent=Math.abs(r.gdp)<.05?'Your tax changes have little effect on the economy so far.':`Your tax changes would make the economy about ${Math.abs(r.gdp).toFixed(1)}% ${r.gdp<0?'smaller':'larger'} in the long run, which ${base>0?'costs':'recovers'} ${B(base)} of revenue a year.`;
subm();const L=r.L.filter(l=>Math.abs(l.x)>=.05).sort((a,b)=>b.x-a.x),mx=Math.max(1,...L.map(l=>Math.abs(l.x))),cut=1992.5-r.def,tx=r.rev-REV;
$('sumt').textContent=L.length?`You ${cut>=0?'cut':'raised'} the deficit by ${B(cut)} a year: ${B(tx)} ${tx>=0?'more':'less'} income and ${B(OUT-r.out)} ${r.out<=OUT?'less':'more'} spending.`+(cut>50?` Kept up for ten years, it would also save very roughly ${B(cut*.3)} a year in interest, which is not counted here.`:''):'Nothing changed yet. Move a slider or switch on a proposal, or start from one of the ready-made plans.';
$('ls').innerHTML=L.map(l=>`<li><span>${l.n}</span><b>${eff(l.x)}</b><button data-x="${l.id}" aria-label="Remove: ${l.n}">✕</button><div class="${l.x<0?'bad':''}" style="width:${Math.max(.5,Math.abs(l.x)/mx*100)}%"></div></li>`).join('');
try{localStorage.setItem('fedbal1',JSON.stringify(S))}catch(e){}}
// Survey submission. FORM_LINK in config.js is the form's pre-filled link; without it the Submit button stays hidden.
const fm=String(window.FORM_LINK||'').match(/^(https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+)\/viewform\?.*?(entry\.\d+)=/);
let sent='',busy=false;try{sent=localStorage.getItem('fedbal-sent')||''}catch(e){}
$('sb').hidden=!fm;
// The code is shown only once a plan has been submitted. "sent" is the last code submitted or opened in this browser.
function mark(c){sent=c;try{localStorage.setItem('fedbal-sent',c)}catch(e){}}
function subm(){if(!fm)return;const c=enc(S),none=!Object.keys(S.sl).length&&!Object.keys(S.tg).length;
$('send').disabled=busy||none||c===sent;$('send').textContent=c===sent?'Submitted':'Submit';
$('cb').hidden=!sent;$('mycode').textContent=sent;$('old').hidden=c===sent;
if(!busy&&c!==sent&&!$('sm').dataset.err)$('sm').textContent=none?'Change something in the budget first.':''}
$('send').addEventListener('click',async()=>{const c=enc(S);busy=true;delete $('sm').dataset.err;subm();$('sm').textContent='Sending…';
// Google does not let the page read its answer, so this only knows that the request went out.
try{await fetch(fm[1]+'/formResponse',{method:'POST',mode:'no-cors',credentials:'omit',body:new URLSearchParams({[fm[2]]:c})});mark(c);$('sm').textContent='Sent. Thank you!'}
catch(e){$('sm').dataset.err=1;$('sm').textContent='That didn\'t go through. Check your connection or ad blocker and try again.'}busy=false;subm()});
let snap=JSON.stringify(S);const save=()=>{const n=JSON.stringify(S);if(n!==snap){H.push(snap);if(H.length>100)H.shift();snap=n}};
const done=()=>{save();draw()};
document.addEventListener('input',e=>{const i=e.target.id;if(e.target.type!=='range')return;if(i==='str')S.str=+e.target.value;else{const v=+e.target.value,t=TAX.find(t=>t.id===i);if(v===(t?t.v:0))delete S.sl[i];else S.sl[i]=v}draw()});
document.addEventListener('change',e=>{const p=P[e.target.id];if(p){if(e.target.checked){if(p.g)for(const o of Object.values(P))if(o.g===p.g)delete S.tg[o.id];S.tg[p.id]=1}else delete S.tg[p.id]}done()});
$('cf').addEventListener('submit',e=>{e.preventDefault();const v=$('ci').value.trim(),p=dec(v);if(!p){$('ce').textContent=v?'That code doesn\'t work. Check it for a missing or mistyped character.':'Enter a plan code first.';return}S=p;mark(enc(p));$('sm').textContent='';done();$('ci').value='';$('ce').textContent='Plan opened.'});
const cp=(t,m,o)=>navigator.clipboard.writeText(t).then(()=>$(o).textContent=m,()=>$(o).textContent='Copying was blocked by the browser');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.goal){S.goal=d.goal;done()}else if(d.dyn){S.dyn=+d.dyn;done()}else if(d.pre){const k={goal:S.goal,dyn:S.dyn,str:S.str};S=Object.assign(mk(d.pre),k);done()}
else if(d.x){delete S.sl[d.x];delete S.tg[d.x];done()}
else if(b.id==='undo'&&H.length){snap=H.pop();S=JSON.parse(snap);draw()}
else if(b.id==='copy'){const r=run(S),t=['My federal budget plan ('+(S.dyn?'dynamic':'conventional')+' scoring)',$('big').textContent+', '+$('sub').textContent,...r.L.sort((a,b)=>b.x-a.x).map(l=>`${eff(l.x)}  ${l.n}`)].join('\n');
cp(t,'Plan copied','cm')}else if(b.id==='cpc')cp(sent,'Code copied','cs')});
const rz=new ResizeObserver(()=>bars(run(S),S));rz.observe(document.body);
draw();

}
