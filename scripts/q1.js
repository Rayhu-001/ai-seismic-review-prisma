const fs=require('fs');const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const ni=s=>String(s||'').toUpperCase().replace(/[^0-9X]/g,'');const nd=d=>String(d||'').toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'');
const it=Object.assign({},require('./issn_titles.json'),require('./issn_titles_rf.json'));const q=require('./qmap.json');
const oa=require('./abs_oa.json');
const tr=require('./rel/torate.json');const ids=new Set(fs.readFileSync('rel/hhh.txt','utf8').split('\n').flatMap(l=>(l.split(':')[1]||'').trim().split(/\s+/)).filter(Boolean).map(Number));
const sel=tr.filter(r=>ids.has(r.rid));
const revRe=/\breview\b|state[- ]of[- ]the[- ]art|survey of|bibliometric|editorial|erratum|corrigendum|retracted|special issue|technical note/i;
const st={};const unk={};
for(const r of sel){ if(!r.Journal){const o=r.DOI&&oa[nd(r.DOI)];if(o&&o.journal)r.Journal=o.journal}
 if(!r.Journal&&r.ISSN)r.Journal=String(r.ISSN).split(/[;,\s]+/).map(ni).map(i=>it[i]).find(Boolean)||'';
 r.Q=r.Journal?(q[norm(r.Journal)]||'not in list'):'no journal';
 r.type=revRe.test(r.Title)?'review/other':'article';
 const k=r.type+' | '+r.Q;st[k]=(st[k]||0)+1;
 if(r.type==='article'&&(r.Q==='not in list'||r.Q==='no journal')){const j=r.Journal||('ISSN '+r.ISSN);unk[j]=(unk[j]||0)+1}}
console.log('HHH',sel.length);console.log(st);
console.log('journals not in list:',Object.keys(unk).length);
console.log(Object.entries(unk).sort((a,b)=>b[1]-a[1]).slice(0,60).map(e=>e[1]+'  '+e[0]).join('\n'));
fs.writeFileSync('rel/hhh_q.json',JSON.stringify(sel));
