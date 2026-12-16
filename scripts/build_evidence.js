// Builds the PRISMA evidence tables from the working files of the 10 Dec 2026 run.
const X=require('xlsx'),fs=require('fs');
const OUT='D:/Research/review revision/PRISMA_evidence/';const E='D:/Research/review revision/search_2026-12/exports/';
const norm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,' ').trim();
const nd=d=>String(d||'').toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'');
const csv=(f,rows)=>{const ws=X.utils.aoa_to_sheet(rows);fs.writeFileSync(OUT+f,'\ufeff'+X.utils.sheet_to_csv(ws,{forceQuotes:true}));console.log(f,rows.length-1)};
const DBN={Scopus:'Scopus',WoS:'Web of Science',IEEE:'IEEE Xplore',SpringerLink:'SpringerLink',ScienceDirect:'ScienceDirect',SemanticScholar:'Semantic Scholar',Scite:'Scite'};
// ---------- replay of merge (six databases), with logging ----------
const recs=[];
{const w=X.readFile(E+'scopus_s6_2653.csv');for(const r of X.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:''}))recs.push({db:'Scopus',Title:r.Title,Year:r.Year,Journal:r['Source title'],DOI:r.DOI,Date:String(r.Year)});}
for(const f of ['wos_s6_0001-1000.xls','wos_s6_1001-1302.xls']){const w=X.readFile(E+f);for(const r of X.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:''}))recs.push({db:'WoS',Title:r['Article Title'],Year:r['Publication Year'],Journal:r['Source Title'],DOI:r.DOI,Date:(r['Publication Date']||'')+' '+r['Publication Year']});}
for(const r of JSON.parse(fs.readFileSync(E+'ieee_s5_775.json')))recs.push({db:'IEEE',Title:r.Title,Year:r.Year,Journal:r.Source,DOI:r.DOI,Date:r.Date||''});
for(const r of JSON.parse(fs.readFileSync(E+'springer_s6_2472.json')))recs.push({db:'SpringerLink',Title:r.Title,Year:r.Year,Journal:r.Journal,DOI:r.DOI,Date:r.Year});
for(const r of JSON.parse(fs.readFileSync(E+'sciencedirect_s6_988.json')))recs.push({db:'ScienceDirect',Title:r.Title,Year:(r.Date.match(/\d{4}/)||[''])[0],Journal:r.Journal,DOI:'',Date:r.Date});
let ssOut=0;for(const r of JSON.parse(fs.readFileSync(E+'semanticscholar_top250.json'))){if(r.Year>=2017&&r.Year<=2026&&!(r.Year===2026&&r.Month==='December'))recs.push({db:'SemanticScholar',Title:r.Text.split(/ [A-Z]\. |(?<=[a-z])[A-Z][a-z]+ ?[A-Z]\./)[0],Year:r.Year,Journal:'',DOI:'',Date:r.Year+' '+r.Month});else ssOut++;}
const late=r=>+r.Year>2026||/dec(ember)?\b.*2026|2026.*\bdec/i.test(r.Date)&&+r.Year===2026;
const removed=[['Database','Title','Year','Journal','DOI','Date as exported','Reason removed','Kept record (duplicate of)']];
const keep=[];for(const r of recs){if(late(r)||+r.Year<2017)removed.push([DBN[r.db],r.Title,r.Year,r.Journal||'',r.DOI||'',r.Date,'Dated after 30 November 2026','']);else keep.push(r);}
const groups=new Map();let dup6=0;
for(const r of keep){const k=r.DOI?'d:'+nd(r.DOI):'t:'+norm(r.Title).slice(0,90);let g=groups.get(k);if(!g)g=groups.get('t:'+norm(r.Title).slice(0,90));
 if(!g){g={...r,dbs:[r.db]};groups.set(k,g);groups.set('t:'+norm(r.Title).slice(0,90),g);}else{dup6++;removed.push([DBN[r.db],r.Title,r.Year,r.Journal||'',r.DOI||'',r.Date,'Duplicate (same DOI, else same first 90 characters of title)',DBN[g.db]+': '+g.Title]);}}
// Scite
const byD=new Map(),byT=new Map();for(const g of new Set(groups.values())){if(g.DOI)byD.set(nd(g.DOI),g);byT.set(norm(g.Title).slice(0,90),g);}
const S=E+'scite_rayfilters/';let scN=0,dupS=0;const sAdded=new Map();
for(const f of fs.readdirSync(S).filter(f=>/^p.*\.csv$/.test(f))){const w=X.readFile(S+f);for(const r of X.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:''})){scN++;
 const t=String(r.title);const g=(r.doi&&byD.get(nd(r.doi)))||byT.get(norm(t).slice(0,90));
 if(g){dupS++;removed.push(['Scite',t,r.year,'',r.doi||'',String(r.year),'Duplicate (same DOI, else same first 90 characters of title)',DBN[g.db]+': '+g.Title]);continue;}
 const k=r.doi?'d'+nd(r.doi):'t'+norm(t).slice(0,90);if(sAdded.has(k)){dupS++;removed.push(['Scite',t,r.year,'',r.doi||'',String(r.year),'Duplicate within Scite',t]);continue;}
 const o={db:'Scite',Title:t,DOI:r.doi};sAdded.set(k,o);byT.set(norm(t).slice(0,90),o);if(r.doi)byD.set(nd(r.doi),o);}}
const nLate=removed.filter(r=>r[6].startsWith('Dated')).length;
console.log('records',recs.length+ssOut,'+scite',scN,'late',nLate,'(SemSch out of window not exported:',ssOut,') dup6',dup6,'dupScite',dupS);
csv('02_records/removed_before_eligibility.csv',removed);
// ---------- unique records and their path ----------
const pool=require('./pool_all.json');const L=require('./lowrules.js');
const tr=require('./rel/torate.json');const H=require('./rel/hhh_q.json');
const key=r=>(r.DOI?'d'+nd(r.DOI):'')+'|'+norm(r.Title).slice(0,120)+'|'+r.Year;
const trMap=new Map(tr.map(r=>[key(r),r]));const hMap=new Map(H.map(r=>[r.rid,r]));
const hhh=new Set(H.map(r=>r.rid));
const strict=new Map(fs.readFileSync('rel/strict_drop.txt','utf8').trim().split(/\r?\n/).map(l=>l.split(' ')).map(([a,b])=>[+a,b]));
const SN={S:'Sensor or signal method',N:'Not a building',G:'Ground-motion focus',I:'Image-processing method',D:'Design or optimisation',A:'AI not the core method',E:'Seismic not the primary focus',B:'Benchmarking existing AI or dataset paper'};
const confRe=/conference|proceedings|procedia|archives of the photogrammetry|web of conferences|engineering proceedings/i;
const termTxt={'Low seismic (no term)':'Low: no seismic term','Low AI (no term)':'Low: no AI term','Low building (no term)':'Low: no building term',pass:'Pass'};
const rows=[['Record ID','Databases','Title','Year','Journal','DOI','1 Term check (title, abstract, keywords)','2 Title rules','First-pass rating ID','3 First-pass rating (Table 2)','4 SJR quartile','5 Strict re-rating','Final status','Study ID in final list']];
const C={};const hand=[['First-pass rating ID','Record ID','Title','Year','Journal','DOI','Result (Table 2)']];let i=0;let unmatched=0;
for(const r of pool){i++;const id='R'+String(i).padStart(5,'0');const t1=termTxt[r.term];let t2='',hid='',t3='',q='',t5='',fin;
 if(r.term!=='pass')fin='Excluded: low relevance (term check)';
 else{t2=L.autoLow(r)||L.autoLowAI(r);if(t2)fin='Excluded: low relevance (title rules)';else{t2='Pass';const T=trMap.get(key(r));if(!T){unmatched++;fin='?';}else{hid=T.rid;
  if(!hhh.has(hid)){t3='Not High on all three';fin='Excluded: low or medium relevance (first-pass rating)';}
  else{t3='High on all three';const h=hMap.get(hid);
   if(h.Q==='Q1'){q='Q1';if(strict.has(hid)){t5='Drop: '+SN[strict.get(hid)];fin='Excluded: low or medium relevance (strict re-rating)';}else{t5='Keep';fin='Full-text candidate';}}
   else if(/^Q[234]$/.test(h.Q)){q=h.Q;fin='Excluded: not Q1';}
   else if(confRe.test(h.Journal||'')){q='Conference series';fin='Excluded: conference series';}
   else{q='Not in SJR list';fin='Excluded: journal not in SJR list';}}
  hand.push([hid,id,r.Title,r.Year,r.Journal||'',r.DOI||'',t3]);}}}
 C[fin]=(C[fin]||0)+1;
 const code='';
 rows.push([id,(r.dbs||[r.db]).map(d=>DBN[d]).join('; '),r.Title,r.Year,r.Journal||'',r.DOI||'',t1,t2,hid,t3,q,t5,fin,code]);}
console.log('unmatched',unmatched,C);
csv('02_records/all_unique_records_73287.csv',rows);
hand.sort((a,b)=>a===hand[0]?-1:b===hand[0]?1:a[0]-b[0]);csv('03_eligibility/first_pass_rating_4637.csv',hand);
