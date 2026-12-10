const X=require('xlsx'),fs=require('fs');const E='D:/Research/review revision/PRISMA_evidence/';const O=E+'05_snowballing/';fs.mkdirSync(O,{recursive:true});
const rd=f=>X.utils.sheet_to_json(X.read(fs.readFileSync(f,'utf8').replace(/^\ufeff/,''),{type:'string',raw:true}).Sheets.Sheet1,{defval:'',raw:true});
const csv=(f,rows)=>{const ws=X.utils.json_to_sheet(rows);fs.writeFileSync(f,'\ufeff'+X.utils.sheet_to_csv(ws));console.log(f.split('/').pop(),rows.length)};
const nd=d=>String(d||'').toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'');const nt=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,'').slice(0,90);
const F=rd(E+'06_included/final_included_265.csv');const db=F.filter(r=>r['Found by']==='Database search');
const seeds=require('./seeds.json');const M=require('./meta.json');const R=require('./rated2.json');const fwd=require('./fwd.json');
const fwdMap=new Map(Object.entries(fwd));
// seeds
const seedRows=db.map(r=>{const s=seeds.find(s=>(r.DOI&&nd(s.doi)===nd(r.DOI))||nt(s.title)===nt(r.Title));const id=s?s.id.split('/').pop():'';
 return {Code:r.Code,Title:r.Title,Year:r.Year,Journal:r.Journal,DOI:r.DOI,'OpenAlex ID':id,'Found in OpenAlex':s?'Yes':'No','References listed (backward)':s?(s.referenced_works||[]).length:'','Citing works (forward)':s?(fwdMap.get(id)||[]).length:''}});
csv(O+'seeds_233.csv',seedRows);
const code=new Map(seedRows.filter(r=>r['OpenAlex ID']).map(r=>[r['OpenAlex ID'],r.Code]));
// all records
const B=new Map(),FW=new Map();seeds.forEach(sd=>{const sid=sd.id.split('/').pop();(sd.referenced_works||[]).forEach(w=>{const k=w.split('/').pop();if(!B.has(k))B.set(k,[]);B.get(k).push(sid)});(fwdMap.get(sid)||[]).forEach(k=>{if(!FW.has(k))FW.set(k,[]);FW.get(k).push(sid)})});
const rid=new Map(R.map(o=>[o['OpenAlex ID'],o]));const rows=[];
const via=(o)=>o['Found by'];
for(const [k,m] of Object.entries(M)){if(seeds.some(s=>s.id.endsWith('/'+k)))continue;const o=rid.get(k);
 if(!o){rows.push({'OpenAlex ID':k,Title:m.title||'',Year:m.publication_year||'',Journal:'',DOI:nd(m.doi),'Found by':[B.has(k)?'backward':'',FW.has(k)?'forward':''].filter(Boolean).join('+'),'Seed codes':[...(B.get(k)||[]),...(FW.get(k)||[])].map(x=>code.get(x)||x).join('; '),Type:m.type||'',Screening:'No details in OpenAlex','R. Term check':'','R. Title rules':'','M. SJR quartile':'','M. Title/abstract check':'','Rated on':'','Author decision':'',Note:'',Status:'Excluded: no details in OpenAlex'});continue}
 rows.push({'OpenAlex ID':k,Title:o.Title,Year:o.Year,Journal:o.Journal,DOI:o.DOI,'Found by':o['Found by'],'Seed codes':String(o['Seeds (OpenAlex IDs)']||'').split(/[;, ]+/).filter(Boolean).map(s=>code.get(s)||s).join('; '),Type:o.Type,Screening:o.Screening,'R. Term check':o['Term check'],'R. Title rules':o['Title rules'],'M. SJR quartile':o['SJR quartile'],'M. Title/abstract check':o['Title/abstract check'],'Rated on':o['Rated on'],'Author decision':o['Author decision'],Note:o.Note,Status:o.Status})}
csv(O+'snowballing_records.csv',rows);
const st={};rows.forEach(r=>st[r.Status]=(st[r.Status]||0)+1);console.log(st);
csv(O+'full_text_check_32.csv',rows.filter(r=>r.Status==='To full-text check').map(r=>({'OpenAlex ID':r['OpenAlex ID'],'Author decision':r['Author decision'],Title:r.Title,Year:r.Year,Journal:r.Journal,DOI:r.DOI,'SJR quartile':r['M. SJR quartile'],'Found by':r['Found by'],'Seed codes':r['Seed codes'],'Full text: include? (Y/N)':'','Reason if N':''})));
