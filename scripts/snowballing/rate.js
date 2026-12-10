const X=require('xlsx'),fs=require('fs');const D='./working/';
const rd=f=>X.utils.sheet_to_json(X.read(fs.readFileSync(f,'utf8').replace(/^\ufeff/,''),{type:'string',raw:true}).Sheets.Sheet1,{defval:'',raw:true});
const nd=d=>String(d||'').toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'');const nt=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,'').slice(0,90);
const S=require(D+'screened.json');const TH=require(D+'tohand.json');const Q1=require(D+'q1.json');
const HHH=new Set([7,12,46,49,56,98,99,123,124,179,192,199,241,249,355,455,458,459,465,466,478,499,501,502,521,542,571,608,45,84,435,460,468,476,546,589,138]);
const kOf=new Map(Q1.map(o=>[o['OpenAlex ID'],o.k]));const qOf=new Map(TH.map(o=>[o['OpenAlex ID'],o.Q]));
const F=rd('./working/author_decisions.csv').filter(r=>/Snowballing/.test(r['Found by']));
const apr=new Map();S.forEach(o=>{const f=F.find(f=>(f.DOI&&nd(f.DOI)===o.DOI)||nt(f.Title)===nt(o.Title));if(f)apr.set(o['OpenAlex ID'],f.Code)});
const cnt={};const inc=k=>cnt[k]=(cnt[k]||0)+1;
S.forEach(o=>{const id=o['OpenAlex ID'];o['Author decision']=apr.get(id)||'';o['SJR quartile']='';o['Title/abstract check']='';o['Rated on']='';o.Note='';
 if(o.Status==='Excluded at rule-based machine check'&&apr.has(id)){o.Note="Passed on to the manual check by the author's decision";o.Status='To manual check'}
 if(o.Status!=='To manual check'){inc(o.Status);return}
 const q=qOf.get(id)||'not in list';o['SJR quartile']=q==='na'||q==='SJR'?'not in list':q;o['Rated on']=o.Abstract?'Title and abstract':'Title only (no abstract in OpenAlex)';
 if(apr.has(id)){o['Title/abstract check']='Include';o.Note=o.Note||"Included by the author's decision at the manual check";o.Status='To full-text check';inc('full text (author decision)');return}
 if(o['SJR quartile']!=='Q1'){o['Title/abstract check']='Exclude: journal '+(o['SJR quartile']==='not in list'?'not in the SJR list':o['SJR quartile']);o.Status='Excluded at title/abstract check';inc('TA journal');return}
 if(HHH.has(kOf.get(id))){o['Title/abstract check']='Include: High on all three (first pass)';o.Status='To full-text check';inc('full text (first pass)');return}
 o['Title/abstract check']='Exclude: not High on all three aspects of Table 2 (first pass)';o.Status='Excluded at title/abstract check';inc('TA relevance')});
console.log(S.length,cnt);
fs.writeFileSync(D+'rated.json',JSON.stringify(S));
const col=o=>({'OpenAlex ID':o['OpenAlex ID'],Title:o.Title,Year:o.Year,Journal:o.Journal,DOI:o.DOI,'Found by':o['Found by'],'Seeds (OpenAlex IDs)':o['Seeds (OpenAlex IDs)'],Screening:o.Screening,'Term check':o['Term check'],'Title rules':o['Title rules'],'SJR quartile':o['SJR quartile'],'Title/abstract check':o['Title/abstract check'],'Rated on':o['Rated on'],'Author decision':o['Author decision'],Note:o.Note,Status:o.Status});
const ft=S.filter(o=>o.Status==='To full-text check').map(o=>({...col(o),Abstract:o.Abstract||'','Full text: include? (Y/N)':'','Reason if N':''}));
const wb=X.utils.book_new();const s1=X.utils.json_to_sheet(ft);s1['!cols']=[{wch:12},{wch:80},{wch:6},{wch:30},{wch:26}];s1['!autofilter']={ref:s1['!ref']};X.utils.book_append_sheet(wb,s1,'Full-text check');
const s2=X.utils.json_to_sheet(S.filter(o=>/title\/abstract/.test(o.Status)).map(col));s2['!autofilter']={ref:s2['!ref']};X.utils.book_append_sheet(wb,s2,'Title-abstract excluded');
const s3=X.utils.json_to_sheet(S.map(col));s3['!autofilter']={ref:s3['!ref']};X.utils.book_append_sheet(wb,s3,'All snowballing records');
fs.mkdirSync('D:/Research/review revision/search_2026-12/snowballing',{recursive:true});X.writeFile(wb,'D:/Research/review revision/search_2026-12/snowballing/Snowballing_OpenAlex_2026-12-10.xlsx');
console.log('full text',ft.length,'author decisions among',ft.filter(o=>o['Author decision']).length);
