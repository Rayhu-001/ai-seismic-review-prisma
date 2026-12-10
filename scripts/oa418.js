const fs=require('fs');const miss=require('./abs418_miss.json');const out=require('./abs418.json');
const UA={'User-Agent':'literature-review-script/1.0'};
const inv=ii=>{if(!ii)return '';const w=[];for(const [k,ps] of Object.entries(ii))for(const p of ps)w[p]=k;return w.join(' ')};
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
(async()=>{for(const [id,doi,title] of miss){let a='',how='';try{
 if(doi){const r=await fetch('https://api.openalex.org/works/doi:'+encodeURIComponent(String(doi).replace(/^https?:\/\/(dx\.)?doi\.org\//,'')),{headers:UA});if(r.ok){a=inv((await r.json()).abstract_inverted_index);how='doi'}}
 if(!a){const r=await fetch('https://api.openalex.org/works?per-page=5&filter=title.search:'+encodeURIComponent(String(title).replace(/[,:|]/g,' ').slice(0,200)),{headers:UA});const j=await r.json();
  const m=(j.results||[]).find(w=>norm(w.title).slice(0,60)===norm(title).slice(0,60));if(m){a=inv(m.abstract_inverted_index);how='title'}}
 }catch(e){how='err '+e.message}
 if(a.length>50)out[id]=a;console.log(id,how||'-',a?a.length:0,String(title).slice(0,70));await new Promise(r=>setTimeout(r,300));}
 fs.writeFileSync('abs418.json',JSON.stringify(out));console.log('now',Object.keys(out).length)})();
