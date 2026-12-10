const fs=require('fs');const S=require('./rated.json').filter(o=>o.Status==='To full-text check');
const UA={headers:{'User-Agent':'literature-review-script/1.0'}};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const strip=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').replace(/^\s*(Abstract|ABSTRACT)\s*/,'').trim();
(async()=>{console.log('total',S.length,'missing',S.filter(o=>!o.Abstract).length);
 for(const o of S){if(o.Abstract){o.AbsSrc='OpenAlex';continue}if(!o.DOI)continue;
  try{const j=await (await fetch('https://api.crossref.org/works/'+encodeURIComponent(o.DOI),UA)).json();const a=strip(j.message&&j.message.abstract);if(a.length>100){o.Abstract=a;o.AbsSrc='Crossref'}}catch(e){}
  await sleep(200)}
 const miss=S.filter(o=>!o.Abstract&&o.DOI);console.log('after Crossref missing',S.filter(o=>!o.Abstract).length);
 try{const r=await fetch('https://api.semanticscholar.org/graph/v1/paper/batch?fields=abstract,externalIds',{method:'POST',headers:{'User-Agent':'literature-review-script/1.0','Content-Type':'application/json'},body:JSON.stringify({ids:miss.map(o=>'DOI:'+o.DOI)})});
  const j=await r.json();if(Array.isArray(j))j.forEach((p,i)=>{if(p&&p.abstract&&p.abstract.length>100){miss[i].Abstract=p.abstract;miss[i].AbsSrc='Semantic Scholar'}});else console.log('S2',r.status,JSON.stringify(j).slice(0,200))}catch(e){console.log('S2 err',e.message)}
 console.log('after S2 missing',S.filter(o=>!o.Abstract).length);
 fs.writeFileSync('abs44.json',JSON.stringify(S));
 S.filter(o=>!o.Abstract).forEach(o=>console.log('-',o.DOI,'|',o.Title.slice(0,80)));})();
