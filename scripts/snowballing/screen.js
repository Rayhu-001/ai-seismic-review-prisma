const X=require('xlsx'),fs=require('fs');const D='./working/';const S26='./';
const rd=f=>X.utils.sheet_to_json(X.read(fs.readFileSync(f,'utf8').replace(/^\ufeff/,''),{type:'string',raw:true}).Sheets.Sheet1,{defval:'',raw:true});
const nd=d=>String(d||'').toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'');const nt=t=>String(t||'').toLowerCase().normalize('NFKD').replace(/<[^>]+>/g,' ').replace(/[^a-z0-9]+/g,'').slice(0,90);
const L=require(S26+'lowrules.js');
const AI=/(artificial intelligence|\bai\b|machine learning|deep learning|neural|\banns?\b|\bcnns?\b|\brnn|lstm|\bgru\b|transformer|\bgnn|generative adversarial|\bgans?\b|u-net|unet|diffusion model|operator|autoencoder|state.space|mamba|physics.(informed|guided)|pinn|attention|random forest|boost|support vector|\bsvm|\bsvr|decision tree|bayesian|nearest|data.driven|surrogate|metamodel|ensemble|reinforcement learning|convolution|recurrent|gaussian process|kriging|yolo|r-cnn|lightgbm|catboost|extreme learning|learning|intelligen|predictive model|classifier|clustering|genetic programming|fuzzy)/i;
const SEIS=/(earthquake|seismic|quake|ground motion|aftershock|mainshock|shak(e|ing) table)/i;
const BLD=/(building|frame|reinforced concrete|\brc\b|steel|masonry|\burm\b|wall|column|beam|high.rise|tall|stor(e)?y|stories|structur|house|housing|residential|dwelling|infill|moment.resisting|brac|timber|isolat|urban|city|portfolio|asset|infrastructure|damage|fragility|vulnerab|loss|resilien|recovery)/i;
const nameRe=/conference series|conference proceedings|web of conferences|engineering proceedings|^procedia|\bprocedia$|vibroengineering procedia|archives of the photogrammetry|proceedings series|cib conferences|^international conference|^proceedings of international|lecture notes/i;
const doiRe=[/^10\.5194\/isprs-(archives|annals)/,/^10\.1088\/(1755-1315|1757-899x|1742-6596)/,/^10\.1051\/(matecconf|e3sconf|shsconf|itmconf|bioconf)/,/^10\.1016\/j\.(proeng|prostr|procs|sbspro|promfg|matpr|egypro|trpro|ifacol|procir|piutam)/,/^10\.3390\/(engproc|proceedings)/,/^10\.21595\/vp/,/^10\.1007\/978-/,/^10\.1201\/978/,/^10\.1061\/97807/,/^10\.1117\/12\./,/^10\.2991\//];
const abs=ii=>{if(!ii)return '';const a=[];for(const [w,ps] of Object.entries(ii))for(const p of ps)a[p]=w;return a.join(' ')};
const C=require(D+'candidates.json');
const R=rd('D:/Research/review revision/PRISMA_evidence/00_records/all_unique_records_73287.csv');
const dbD=new Set(R.map(r=>nd(r.DOI)).filter(Boolean)),dbT=new Set(R.map(r=>nt(r.Title)));
const out=[];const cnt={};const inc=k=>cnt[k]=(cnt[k]||0)+1;
for(const w of C){const src=w.primary_location&&w.primary_location.source||{};const d=nd(w.doi);const J=src.display_name||'';const A=abs(w.abstract_inverted_index);
 const o={'OpenAlex ID':w.id.split('/').pop(),Title:w.title||'',Year:w.publication_year,Date:w.publication_date,Journal:J,'Source type':src.type||'',Type:w.type,Language:w.language,DOI:d,'Found by':w.via,'Seeds (OpenAlex IDs)':w.seeds.map(s=>s.split('/').pop()).join(' '),Screening:'','Term check':'','Title rules':'',Status:''};
 let why='';
 if(!(w.publication_date>='2017-01-01'&&w.publication_date<='2026-11-30'))why='Outside time window';
 else if(w.type!=='article'||src.type!=='journal'||nameRe.test(J)||doiRe.some(re=>re.test(d)))why='Not a journal article (type '+w.type+', source '+(src.type||'none')+')';
 else if(w.language!=='en')why='Not English';
 else if((d&&dbD.has(d))||dbT.has(nt(w.title)))why='Duplicate: already in the database search records';
 if(why){o.Screening='Excluded: '+why;o.Status='Excluded at screening';inc('S '+why.replace(/ \(.*/,''));out.push(o);continue}
 o.Screening='Pass';const ta=(w.title||'')+' '+A;const hasA=!!A;
 const s=SEIS.test(ta),b=BLD.test(ta),a=AI.test(ta)||!hasA;o['Term check']=!s?'Low: no seismic term':!a?'Low: no AI term':!b?'Low: no building term':'Pass';
 if(o['Term check']!=='Pass'){o.Status='Excluded at rule-based machine check';inc('A term');out.push(o);continue}
 const t2=L.autoLow({Title:w.title})||L.autoLowAI({Title:w.title,Abstract:A});o['Title rules']=t2||'Pass';
 if(t2){o.Status='Excluded at rule-based machine check';inc('A title');out.push(o);continue}
 o.Status='To manual check';o.Abstract=A;inc('to hand');out.push(o)}
console.log(C.length,cnt);
fs.writeFileSync(D+'screened.json',JSON.stringify(out));
