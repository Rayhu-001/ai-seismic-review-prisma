const fs=require('fs');const m=require('./merged7_rf.json');const oa=require('./abs_oa.json');
const nd=d=>String(d||'').toLowerCase().trim().replace(/^https?:\/\/(dx\.)?doi\.org\//,'');
const AI=/(artificial intelligence|\bai\b|machine learning|deep learning|neural|\banns?\b|\bcnns?\b|\brnn|lstm|\bgru\b|transformer|\bgnn|generative adversarial|\bgans?\b|u-net|unet|diffusion model|operator|autoencoder|state.space|mamba|physics.(informed|guided)|pinn|attention|random forest|boost|support vector|\bsvm|\bsvr|decision tree|bayesian|nearest|data.driven|surrogate|metamodel|ensemble|reinforcement learning|convolution|recurrent|gaussian process|kriging|yolo|r-cnn|lightgbm|catboost|extreme learning|learning|intelligen|predictive model|classifier|clustering|genetic programming|fuzzy)/i;
const SEIS=/(earthquake|seismic|quake|ground motion|aftershock|mainshock|shak(e|ing) table)/i;
const BLD=/(building|frame|reinforced concrete|\brc\b|steel|masonry|\burm\b|wall|column|beam|high.rise|tall|stor(e)?y|stories|structur|house|housing|residential|dwelling|infill|moment.resisting|brac|timber|isolat|urban|city|portfolio|asset|infrastructure|damage|fragility|vulnerab|loss|resilien|recovery)/i;
let st={pass:0,noAI:0,noSeis:0,noBld:0,titleOnly:0};const P=[];
for(const r of m){if(!r.Abstract&&r.DOI&&oa[nd(r.DOI)]){r.Abstract=oa[nd(r.DOI)].a;if(!r.Journal)r.Journal=oa[nd(r.DOI)].j}
 const ta=r.Title+' '+(r.Abstract||'')+' '+(r.Keywords||'');const hasA=!!r.Abstract;
 const s=SEIS.test(ta),b=BLD.test(ta),a=AI.test(ta)||!hasA;
 r.term=!s?'Low seismic (no term)':!a?'Low AI (no term)':!b?'Low building (no term)':'pass';
 if(r.term==='pass'){st.pass++;if(!hasA)st.titleOnly++;P.push(r)}else if(!s)st.noSeis++;else if(!a)st.noAI++;else st.noBld++;}
console.log(st);fs.writeFileSync('pool_all.json',JSON.stringify(m));fs.writeFileSync('pool_pass.json',JSON.stringify(P));
const g={};P.forEach(r=>{const k=(r.dbs||[r.db]).includes('Scite')&&(r.dbs||[r.db]).length===1?'scite only':'six dbs';g[k]=(g[k]||0)+1});console.log(g);
