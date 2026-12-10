const X=require('xlsx'),fs=require('fs');const E='D:/Research/review revision/search_2026-12/exports/';
const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const nd=d=>String(d||'').toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'');
const recs=[];
// Scopus
{const w=X.readFile(E+'scopus_s6_2653.csv');for(const r of X.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:''}))recs.push({db:'Scopus',Title:r.Title,Year:r.Year,Journal:r['Source title'],DOI:r.DOI,Abstract:r.Abstract,Keywords:r['Author Keywords'],ISSN:r.ISSN||'',Date:String(r.Year)});}
// WoS
for(const f of ['wos_s6_0001-1000.xls','wos_s6_1001-1302.xls']){const w=X.readFile(E+f);for(const r of X.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:''}))recs.push({db:'WoS',Title:r['Article Title'],Year:r['Publication Year'],Journal:r['Source Title'],DOI:r.DOI,Abstract:r.Abstract,Keywords:r['Author Keywords'],ISSN:[r.ISSN,r.eISSN].filter(Boolean).join(';'),Date:(r['Publication Date']||'')+' '+r['Publication Year']});}
// IEEE
for(const r of JSON.parse(fs.readFileSync(E+'ieee_s5_775.json')))recs.push({db:'IEEE',Title:r.Title,Year:r.Year,Journal:r.Source,DOI:r.DOI,Abstract:r.Abstract,Keywords:'',ISSN:'',Date:r.Date||''});
// Springer
for(const r of JSON.parse(fs.readFileSync(E+'springer_s6_2472.json')))recs.push({db:'SpringerLink',Title:r.Title,Year:r.Year,Journal:r.Journal,DOI:r.DOI,Abstract:'',Keywords:'',ISSN:'',Date:r.Year});
// ScienceDirect
for(const r of JSON.parse(fs.readFileSync(E+'sciencedirect_s6_988.json')))recs.push({db:'ScienceDirect',Title:r.Title,Year:(r.Date.match(/\d{4}/)||[''])[0],Journal:r.Journal,DOI:'',PII:r.PII,Abstract:'',Keywords:'',ISSN:'',Date:r.Date});
// Semantic Scholar: in window only
for(const r of JSON.parse(fs.readFileSync(E+'semanticscholar_top250.json')))if(r.Year>=2017&&r.Year<=2026&&!(r.Year===2026&&r.Month==='December'))recs.push({db:'SemanticScholar',Title:r.Text.split(/ [A-Z]\. |(?<=[a-z])[A-Z][a-z]+ ?[A-Z]\./)[0],Year:r.Year,Journal:'',DOI:'',Abstract:'',Keywords:'',ISSN:'',Date:r.Year+' '+r.Month,Raw:r.Text});
// time window: drop Dec 2026 / 2027 where a month is known
const late=r=>+r.Year>2026||/dec(ember)?\b.*2026|2026.*\bdec/i.test(r.Date)&&+r.Year===2026;
const counts={};for(const r of recs){counts[r.db]=counts[r.db]||{all:0,late:0};counts[r.db].all++;if(late(r))counts[r.db].late++;}
const keep=recs.filter(r=>!late(r)&&+r.Year>=2017);
// dedupe: DOI else title key
const groups=new Map();for(const r of keep){const k=r.DOI?'d:'+nd(r.DOI):'t:'+norm(r.Title).slice(0,90);let g=groups.get(k);if(!g){const tk='t:'+norm(r.Title).slice(0,90);g=groups.get(tk);} if(!g){g={...r,dbs:[r.db]};groups.set(k,g);groups.set('t:'+norm(r.Title).slice(0,90),g);}else{if(!g.dbs.includes(r.db))g.dbs.push(r.db);for(const f of ['DOI','Abstract','Keywords','ISSN','Journal'])if(!g[f]&&r[f])g[f]=r[f];}}
const uniq=[...new Set(groups.values())];
console.log('per db',JSON.stringify(counts));console.log('after window',keep.length,'unique',uniq.length);
fs.writeFileSync('merged.json',JSON.stringify(uniq));
