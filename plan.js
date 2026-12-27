// The budget model and the plan codes. No page code here, so tools/decode.js can use it too.
const GDP=31900,K=31900/46650,INT=1051.8,REV=5403.3,OUT=7395.8,exp=Math.exp;
// Tax levers: f(value) = conventional revenue change ($B, 2026 size); d = share lost to economic feedback; k = % GDP lost per 1% of GDP raised
const inc=t=>{const x=t-16.2,r=2845.5/175.4+x;return 175.4*r*((.75-.0131*x)/.75)**.25-2845.5};
const TAX=[
{id:'inc',n:'Average income tax rate',min:10,max:26,st:.1,v:16.2,u:'%',f:inc,d:.4,k:1.62,h:v=>v==16.2?'Today, about 16.2% of all reported income':`Like moving every bracket ${v>16.2?'up':'down'} ${Math.abs((v-16.2)*1.31).toFixed(1)} points`},
{id:'corp',n:'Corporate tax rate',min:10,max:40,st:1,v:21,u:'%',f:v=>381.4*v/21*((100-v)/79)**1.3-381.4,d:.29,k:1.4,h:()=>'Today 21%. It was 35% before 2018'},
{id:'gain',n:'Top capital gains rate',min:15,max:30,st:1,v:20,u:'%',f:v=>{const x=v-20;return 6.64*x-.371*x*x},d:0,k:0,h:()=>'Today 20%. Investors delay selling as this rises, so gains fade near 29%'},
{id:'ss',n:'Social Security payroll tax',min:8,max:18,st:.2,v:12.4,u:'%',f:v=>93.8*(v-12.4),d:.21,k:.81,h:()=>'Today 12.4%, split between worker and employer, on pay up to the cap'},
{id:'hi',n:'Medicare payroll tax',min:1,max:7,st:.1,v:2.9,u:'%',f:v=>113*(v-2.9),d:.21,k:.81,h:()=>'Today 2.9% on all pay, split between worker and employer'},
{id:'vat',n:'Value-added tax (VAT)',min:0,max:25,st:1,v:0,u:'%',f:(v,s)=>(s.tg.narrow?370:580)*K*21*v/(100+v),d:.2,k:.63,nw:1,h:()=>'None today. A tax on consumption, collected at each stage of production'},
{id:'co2',n:'Carbon tax',min:0,max:200,st:5,v:0,p:'$',u:' a ton',f:v=>2.516*v*exp(-.00294*v),d:.14,k:.59,nw:1,h:()=>'None today. Emissions fall as the tax rises, so revenue grows more slowly'},
{id:'tar',n:'Tariffs on all imports',min:-5,max:20,st:1,v:0,sg:1,u:' points',f:v=>19.6*v*exp(-.025*v),d:.2,k:.63,h:()=>'Change from today\'s tariffs, which raised $173 billion after refunds'},
{id:'gas',n:'Gasoline tax increase',min:0,max:60,st:5,v:0,sg:1,u:'¢ a gallon',f:v=>1.74*v-.0102*v*v,d:.14,k:.59,h:()=>'On top of today\'s 18.4¢. Diesel rises by a third more'}];
const SP=[
{id:'sss',n:'Social Security benefits',b:1667.5,lo:-30,hi:20,l:'Social Security',h:'$1,668 billion. Every benefit check changes by this much'},
{id:'mcr',n:'Medicare',b:1072.6,lo:-30,hi:20,h:'$1,073 billion, net of premiums'},
{id:'mcd',n:'Medicaid',b:723,lo:-40,hi:20,h:'$723 billion in federal grants to states'},
{id:'def',n:'Defense',b:965.2,lo:-50,hi:50,h:'$965 billion, including nuclear weapons work'},
{id:'vet',n:'Veterans',b:416.2,lo:-30,hi:20,h:'$416 billion for disability pay, health care and other benefits'},
{id:'net',n:'SNAP, SSI and earned income credit',b:234.3,lo:-50,hi:50,l:'Safety net',h:'$234 billion in food aid and cash support'},
{id:'oth',n:'Everything else',b:1265.2,lo:-50,hi:20,l:'All else',h:'$1,265 billion: transportation, education, federal pensions, health insurance credits, border security, science, foreign aid and more'}];
// Proposals: [id, name, note, amount, target, group, d, k]. Amount is CBO's 2036 figure unless raw. Positive cuts the deficit.
const PG=[
['Social Security',[
['fra','Raise the full retirement age','Phased in by birth year. Savings keep growing after the tenth year',50,'sss'],
['cpi','Slower cost-of-living increases','Uses the chained CPI, about 0.25 points a year lower. Also covers veterans and other pensions',64.7,'sss'],
['dis','Require more recent work for disability benefits','',12.3,'sss'],
['slg','Cover newly hired state and local workers','They would start paying in now',30.1,'rev','',.21,.81]]],
['Social Security benefit formula (pick one)',[
['hi50','Trim benefits for the top half of earners','Phased in over five years for new retirees',68,'sss','ssf'],
['flat','Flat benefit for new retirees','Everyone gets 125% of the poverty guideline',193,'sss','ssf']]],
['Social Security pay cap (pick one)',[
['capn','Tax all pay, with no added benefits','Today the tax stops at $192,300 of pay (2027)',225.6,'rev','cap',.44,1.87],
['capb','Tax all pay, and count it toward benefits','',208.7,'rev','cap',.44,1.87]]],
['Medicare',[
['ma','Cut Medicare Advantage benchmarks by 10%','Pays private plans less',89,'mcr'],
['pb','Raise Part B premiums','Enrollees cover more of the cost',101,'mcr'],
['site','Pay hospital clinics the same as doctors\' offices','Known as site-neutral payment',30,'mcr'],
['gme','Consolidate payments for training doctors','',26,'mcr'],
['bad','Stop covering unpaid patient bills','Medicare now reimburses hospitals for part of these',6.8,'mcr']]],
['Medicaid (pick one)',[
['cap','Cap federal spending per enrollee','Grows with general inflation, slower than health costs',149.9,'mcd','mcd'],
['flr','Remove the 50% floor on the federal share','Hits higher-income states',85,'mcd','mcd'],
['aca','Lower the match for the expansion group','Pays the normal rate for adults added under the Affordable Care Act',77,'mcd','mcd']]],
['Military: cut',[
['f22','Retire the F-22 fleet','184 aircraft',4.9,'def'],
['cvn','Stop building Ford-class carriers','Cancels the fifth and sixth ships',4.5,'def'],
['bah','Cover 80% of housing costs for service members','',5.2,'def']]],
['Military: add',[
['dome','Build a full Golden Dome missile shield','CBO puts it at $1.2 trillion over 20 years. The Pentagon\'s estimate is far lower',-60,'def','',0,0,1],
['bbg','Build the planned battleships','Extra cost compared with building destroyers',-8.5,'def']]],
['Veterans and other spending',[
['vam','Means-test veterans\' disability pay','Phases out above the 70th percentile of household income',68,'vet'],
['grt','Cut education and transportation grants to states by a third','',49,'oth'],
['pay','Hold federal civilian raises 1 point lower each year','',27.5,'oth'],
['intl','Cut international affairs by 25%','',15,'oth'],
['farm','End main farm subsidy programs','',13.4,'oth']]],
['Itemized deductions (pick one)',[
['itn','Eliminate itemized deductions','Mortgage interest, charity, and state and local taxes',142.6,'rev','it',.72,3],
['it22','Limit the value of itemized deductions to 22%','',82.4,'rev','it',.18,.6]]],
['Employer health insurance (pick one)',[
['e50','Tax premiums above the median plan','',235.3,'rev','ehi',.24,1.24],
['e75','Tax premiums above the 75th percentile plan','',139.7,'rev','ehi',.24,1.24]]],
['Wealth and investment',[
['dth','Tax unrealized gains at death','Ends the step-up in basis',114.5,'rev'],
['wlth','5% yearly wealth tax above $1 billion','Tax Foundation estimate. Estimates vary widely',121.7,'rev','',0,0,1],
['ftt','0.01% tax on financial trades','',48,'rev','',.2,.63],
['niit','Extend the 3.8% investment tax to active business owners','',41.9,'rev','',.29,1.68],
['car','Tax carried interest as pay','',22.9,'rev','',.63,0],
['ret','Lower retirement contribution limits','',28.3,'rev','',.2,.63]]],
['Business and consumption',[
['fgn','Tax companies\' foreign income more fully','',54.1,'rev'],
['sin','Raise alcohol and tobacco taxes','Indexed to inflation',16.6,'rev','',.14,.59],
['narrow','Exempt food, health care, college and new homes from the VAT','Only matters if you add a VAT',0,'vat']]]];
const P={};PG.forEach(([,a])=>a.forEach(x=>P[x[0]]={id:x[0],n:x[1],h:x[2],a:x[8]?x[3]:x[3]*K,t:x[4],g:x[5]||'',d:x[6]||0,k:x[7]||0}));
const PRE={none:{},
tax:{sl:{inc:19.2,corp:28,vat:10,co2:50},tg:['capn','it22','e75','dth','wlth','fgn','niit','ftt']},
cut:{sl:{sss:-14,mcr:-18,mcd:-20,def:-28,vet:-18,net:-32,oth:-41},tg:['fra','cpi','flat','ma','pb','site','gme','cap','grt','pay','intl','farm','vam','f22','cvn']},
mix:{sl:{inc:17.6,corp:25,vat:6,co2:40,sss:-3,mcr:-4,def:-13,oth:-18},tg:['fra','cpi','hi50','capn','ma','pb','site','gme','aca','it22','dth','fgn','niit','ftt']}};
const fresh=()=>({sl:{},tg:{},goal:'0',dyn:0,str:100});
const mk=n=>{const p=PRE[n],s=fresh();Object.assign(s.sl,p.sl);(p.tg||[]).forEach(t=>s.tg[t]=1);return s};
const B=x=>{const a=Math.abs(x);return a>=1e3?'$'+(a/1e3).toFixed(2)+' trillion':'$'+Math.round(a)+' billion'};
const eff=x=>Math.abs(x)<.5?'No change':(x>0?'−':'+')+(Math.abs(x)>=1e3?'$'+(Math.abs(x)/1e3).toFixed(2)+'T':'$'+Math.round(Math.abs(x))+'B');
// The model. Returns totals and the list of changes; it = deficit reduction.
function run(s){const q=s.dyn?s.str/100:0,L=[],R={};let g=0,rv=0;
const add=(id,n,c,d,k)=>{const x=c*(1-d*q);g-=k*q*c/GDP*100;rv+=x;R[id]=x;L.push({id,n,x})};
for(const t of TAX){const v=s.sl[t.id]??t.v;if(v!==t.v)add(t.id,`${t.n}: ${show(t,v)}`,t.f(v,s),t.d,t.k)}
for(const p of Object.values(P))if(s.tg[p.id]&&p.t==='rev')add(p.id,p.n,p.a*(p.g==='cap'?(s.sl.ss??12.4)/12.4:1),p.d,p.k);
let out=INT;const seg=[];
for(const c of SP){let b=c.b;for(const p of Object.values(P))if(s.tg[p.id]&&p.t===c.id){b-=p.a;R[p.id]=p.a;L.push({id:p.id,n:p.n,x:p.a})}
const v=s.sl[c.id]||0,x=-b*v/100;if(v){R[c.id]=x;L.push({id:c.id,n:`${c.n}: ${v>0?'+':'−'}${Math.abs(v)}%`,x})}
out+=b-x;seg.push([c.l||c.n,b-x])}
seg.push(['Interest',INT,'f']);const rev=REV+rv;return{L,R,rev,out,def:out-rev,gdp:g,seg}}
function show(t,v){const a=t.st<1?v.toFixed(1):v;return(t.sg&&v>0?'+':'')+(t.p||'')+String(a).replace('-','−')+t.u}
// Plan codes. The plan is packed into the code, so nothing is stored.
// Version 1 depends on these lists, their order, and each slider's min, max, step and default.
// To change any of them, keep these as they are for old codes and add a version 2.
const C1={s:TAX.map(t=>[t.id,t.min,t.max,t.st,t.v]).concat(SP.map(c=>[c.id,c.lo,c.hi,1,0])),
g:[['hi50','flat'],['capn','capb'],['cap','flr','aca'],['itn','it22'],['e50','e75'],...['fra','cpi','dis','slg','ma','pb','site','gme','bad','f22','cvn','bah','dome','bbg','vam','grt','pay','intl','farm','dth','wlth','ftt','niit','car','ret','fgn','sin','narrow'].map(x=>[x])]};
const A='0123456789ABCDEFGHJKMNPQRSTVWXYZ',GO=['0','p','3'],sum=t=>{let h=7;for(const c of t)h=(h*33+A.indexOf(c)+1)%1021;return A[h>>5]+A[h&31]};
function enc(s){const d=[[1,32],[GO.indexOf(s.goal),3],[s.dyn?s.str/10+1:0,17]];
for(const[i,a,b,t,v]of C1.s){const x=s.sl[i],on=x!==undefined&&x!==v;d.push([+on,2]);if(on)d.push([Math.round((x-a)/t),Math.round((b-a)/t)+1])}
for(const g of C1.g)d.push([g.findIndex(i=>s.tg[i])+1,g.length+1]);
let n=0n;for(const[v,m]of d.reverse())n=n*BigInt(m)+BigInt(v);let o='';while(n){o=A[Number(n&31n)]+o;n>>=5n}
return(o+sum(o)).match(/.{1,4}/g).join('-')}
function dec(x){const c=x.toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,''),o=c.slice(0,-2);
if(o.length<1||o.length>60||[...c].some(k=>!A.includes(k))||sum(o)!==c.slice(-2))return null;
let n=0n;for(const k of o)n=n*32n+BigInt(A.indexOf(k));const p=m=>{const v=Number(n%BigInt(m));n/=BigInt(m);return v};
if(p(32)!==1)return null;const s=fresh();s.goal=GO[p(3)];const y=p(17);if(y){s.dyn=1;s.str=(y-1)*10}
for(const[i,a,b,t]of C1.s)if(p(2))s.sl[i]=+(a+p(Math.round((b-a)/t)+1)*t).toFixed(1);
for(const g of C1.g){const v=p(g.length+1);if(v)s.tg[g[v-1]]=1}return n===0n?s:null}
if(typeof module!=='undefined')module.exports={TAX,SP,PG,P,GDP,INT,REV,OUT,run,enc,dec};
