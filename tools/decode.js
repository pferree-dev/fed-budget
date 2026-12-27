// Turns survey responses into one row per plan.
// Usage: node tools/decode.js responses.csv > plans.csv
// responses.csv is the Google Sheet of answers, saved with File > Download > CSV.
const fs=require('fs'),{TAX,SP,P,GDP,INT,REV,OUT,run,dec}=require('../plan.js');
const file=process.argv[2];if(!file){console.error('Usage: node tools/decode.js responses.csv > plans.csv');process.exit(1)}
const parse=t=>{const R=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){r.push(c);c=''}else if(x==='\n'){r.push(c);R.push(r);r=[];c=''}else if(x!=='\r')c+=x}if(c||r.length){r.push(c);R.push(r)}return R};
const cell=v=>/[",\n]/.test(String(v))?'"'+String(v).replace(/"/g,'""')+'"':v,n1=x=>Math.round(x*10)/10;
const rows=parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')).slice(1).filter(r=>r.some(Boolean)),L=[...TAX,...SP],ps=Object.values(P);
console.log(['submitted','code','deficit_bn','goal','goal_met','scoring','feedback_pct','income_change_bn','spending_change_bn',...L.map(l=>'lever_'+l.id),...ps.map(p=>'policy_'+p.id)].join());
let ok=0,bad=0,met=0;const uses={};
for(const r of rows){const code=r.slice(1).find(c=>dec(c)),s=code&&dec(code);if(!s){bad++;continue}ok++;
const x=run(s),g=s.goal==='0'?0:s.goal==='p'?INT:GDP*.03,hit=x.def-g<=.5;if(hit)met++;
for(const l of L)if(s.sl[l.id]!==undefined)uses[l.n]=(uses[l.n]||0)+1;for(const p of ps)if(s.tg[p.id])uses[p.n]=(uses[p.n]||0)+1;
console.log([r[0],code.trim(),n1(x.def),{0:'balance',p:'balance except interest',3:'3% of GDP'}[s.goal],+hit,s.dyn?'dynamic':'conventional',s.dyn?s.str:'',n1(x.rev-REV),n1(x.out-OUT),...L.map(l=>s.sl[l.id]??l.v??0),...ps.map(p=>+!!s.tg[p.id])].map(cell).join())}
console.error(`${ok} plans read, ${bad} skipped as invalid. ${met} met their goal.\nMost used levers and proposals:`);
Object.entries(uses).sort((a,b)=>b[1]-a[1]).slice(0,10).forEach(([k,v])=>console.error(`  ${v}  ${k}`));
