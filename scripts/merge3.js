const X=require('xlsx'),fs=require('fs');const E='D:/Research/review revision/search_2026-12/exports/scite_rayfilters/';
const {cand}=require('./loose.js');
const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const nd=d=>String(d||'').toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'');
const ni=s=>String(s||'').toUpperCase().replace(/[^0-9X]/g,'');
const m=require('./merged.json');
const issnJ={};for(const r of m)if(r.Journal&&r.ISSN)for(const i of String(r.ISSN).split(/[;,\s]+/).map(ni).filter(x=>x.length===8))issnJ[i]=issnJ[i]||r.Journal;
const sc=[];for(const f of fs.readdirSync(E).filter(f=>/^p.*\.csv$/.test(f))){const w=X.readFile(E+f);for(const r of X.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:''}))sc.push({db:'Scite',Title:String(r.title),Year:r.year,DOI:r.doi,Abstract:String(r.abstract||'').replace(/^\s*abstract\s*/i,'').replace(/\s+/g,' ').trim(),ISSN:String(r.issns||''),Journal:''});}
console.log('scite rows',sc.length);
const byD=new Map(),byT=new Map();for(const r of m){if(r.DOI)byD.set(nd(r.DOI),r);byT.set(norm(r.Title).slice(0,90),r);}
let overlap=0,dupIn=0;const added=new Map();
for(const r of sc){const g=(r.DOI&&byD.get(nd(r.DOI)))||byT.get(norm(r.Title).slice(0,90));
 if(g){overlap++;const ds=Array.isArray(g.dbs)?g.dbs:[g.db];if(!ds.includes('Scite'))ds.push('Scite');g.dbs=ds;if(!g.Abstract&&r.Abstract)g.Abstract=r.Abstract;continue;}
 const k=r.DOI?'d'+nd(r.DOI):'t'+norm(r.Title).slice(0,90);if(added.has(k)){dupIn++;continue;}
 r.Journal=r.ISSN.split(/[;,\s]+/).map(ni).map(i=>issnJ[i]).find(Boolean)||'';
 r.dbs=['Scite'];
 added.set(k,r);byT.set(norm(r.Title).slice(0,90),r);if(r.DOI)byD.set(nd(r.DOI),r);}
const A=[...added.values()];
console.log('overlap with 6 dbs',overlap,'dup within scite',dupIn,'scite-only unique',A.length);
fs.writeFileSync('rf_added.json',JSON.stringify(A));fs.writeFileSync('merged7_rf.json',JSON.stringify(m.concat(A)));
const ui={};c.filter(r=>!r.Journal).forEach(r=>r.ISSN.split(/[;,\s]+/).map(ni).filter(x=>x.length===8).slice(0,1).forEach(i=>ui[i]=(ui[i]||0)+1));fs.writeFileSync('unk_issn_rf.json',JSON.stringify(ui));console.log('unknown issns',Object.keys(ui).length);
