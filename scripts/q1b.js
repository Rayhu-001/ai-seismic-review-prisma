const fs=require('fs');
const n2=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/\([^)]*\)/g,' ').replace(/&amp;|&/g,' and ').replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,' ').replace(/^the /,'').trim();
const q0=require('./qmap.json');const q={};for(const [k,v] of Object.entries(q0))q[n2(k)]=v;
const sel=require('./rel/hhh_q.json');const st={};const unk={};
for(const r of sel){ if(r.Q==='not in list'){const v=q[n2(r.Journal)];if(v)r.Q=v}
 st[r.Q]=(st[r.Q]||0)+1; if(r.Q==='not in list'||r.Q==='no journal'){const j=r.Journal||'(no journal name)';unk[j]=(unk[j]||0)+1}}
console.log(st,Object.keys(unk).length);fs.writeFileSync('rel/hhh_q.json',JSON.stringify(sel));
fs.writeFileSync('rel/unk_journals.txt',Object.entries(unk).sort((a,b)=>b[1]-a[1]).map(e=>e[1]+'\t'+e[0]).join('\n'));
