const fs=require('fs');const D='./working/';
const UA={headers:{'User-Agent':'literature-review-script/1.0'}};const sleep=ms=>new Promise(r=>setTimeout(r,ms));let nreq=0;
async function get(u){for(let t=0;t<6;t++){try{nreq++;const r=await fetch(u+(process.env.OA_KEY?'&api_key='+process.env.OA_KEY:''),UA);if(r.status===429||r.status>=500){console.log('status',r.status);await sleep(5000);continue}if(!r.ok){console.log('status',r.status,await r.text().then(s=>s.slice(0,200)));throw new Error(r.status)}return await r.json()}catch(e){await sleep(2000)}}throw new Error('fail '+u)}
const SEL='id,doi,title,publication_year,publication_date,type,language,primary_location,abstract_inverted_index';
(async()=>{
 const seeds=JSON.parse(fs.readFileSync(D+'seeds.json'));
 const F=fs.existsSync(D+'fwd.json')?JSON.parse(fs.readFileSync(D+'fwd.json')):{};
 for(const s of seeds){const id=s.id.split('/').pop();if(F[id])continue;const ids=[];
  for(let p=1;p<=50;p++){const j=await get(`https://api.openalex.org/works?filter=cites:${id}&per-page=200&page=${p}&select=id`);ids.push(...j.results.map(w=>w.id.split('/').pop()));if(ids.length>=j.meta.count||!j.results.length)break}
  F[id]=ids;fs.writeFileSync(D+'fwd.json',JSON.stringify(F))}
 console.log('forward done, seeds',Object.keys(F).length,'requests',nreq);
 const back=new Map(),fwd=new Map();for(const s of seeds){const sid=s.id.split('/').pop();for(const w of s.referenced_works||[]){const k=w.split('/').pop();if(!back.has(k))back.set(k,[]);back.get(k).push(sid)}
  for(const k of F[sid]||[]){if(!fwd.has(k))fwd.set(k,[]);fwd.get(k).push(sid)}}
 const all=new Set([...back.keys(),...fwd.keys()]);seeds.forEach(s=>all.delete(s.id.split('/').pop()));console.log('backward',back.size,'forward',fwd.size,'candidates',all.size);
 const M=fs.existsSync(D+'meta.json')?JSON.parse(fs.readFileSync(D+'meta.json')):{};const ids=[...all].filter(i=>!M[i]);
 for(let i=0;i<ids.length;i+=50){const b=ids.slice(i,i+50);const j=await get('https://api.openalex.org/works?per-page=50&select='+SEL+'&filter=openalex_id:'+b.join('|'));for(const w of j.results)M[w.id.split('/').pop()]=w;b.forEach(x=>{if(!M[x])M[x]={id:x,missing:true}});
  if(i%1000===0){fs.writeFileSync(D+'meta.json',JSON.stringify(M));console.log('meta',i,'/',ids.length)}}
 fs.writeFileSync(D+'meta.json',JSON.stringify(M));
 const C=[...all].map(k=>{const m=M[k];return {...m,via:[back.has(k)?'backward':'',fwd.has(k)?'forward':''].filter(Boolean).join('+'),seeds:[...(back.get(k)||[]),...(fwd.get(k)||[])]}}).filter(m=>!m.missing);
 fs.writeFileSync(D+'candidates.json',JSON.stringify(C));console.log('candidates with metadata',C.length,'requests',nreq);
})();
