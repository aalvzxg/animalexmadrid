// Almacén de fotos: primero en el móvil (IndexedDB, funciona sin cobertura) y después en la cuenta (assets).
// Una referencia es "l:<clave>" (pendiente, en este móvil) o "a:<id>" (subida).
const FOT=(()=>{const KM='animalex-madrid-mv',loc={},mem={},rev={};let db=null,mv={};try{mv=JSON.parse(localStorage.getItem(KM))||{}}catch{}
const op=(m,f)=>new Promise((ok,no)=>{if(!db)return no(new Error('sin almacén'));const t=db.transaction('f',m),r=f(t.objectStore('f'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)});
const abre=()=>new Promise(ok=>{try{const r=indexedDB.open('animalex-madrid',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>{db=r.result;ok()};r.onerror=r.onblocked=()=>ok()}catch{ok()}});
return{
 async init(){await abre();try{const ks=await op('readonly',s=>s.getAllKeys()),vs=await op('readonly',s=>s.getAll());ks.forEach((k,i)=>{loc[k]=URL.createObjectURL(vs[i]);if(mv[k])rev[mv[k]]=loc[k]})}catch{}},
 src(r){if(typeof r!=='string')return '';if(loc[r])return loc[r];r=mv[r]||r;return rev[r]||(/^a:[\w-]+$/.test(r)?'/_blob/'+r.slice(2):'')},
 async guarda(b){const k='l:'+Date.now().toString(36)+Math.random().toString(36).slice(2,9);loc[k]=URL.createObjectURL(b);mem[k]=b;let ok=true;try{await op('readwrite',s=>s.put(b,k));delete mem[k]}catch{ok=false}return{k,ok}},
 subida:r=>mv[r],
 async sube(as,k){if(mv[k])return mv[k];const b=mem[k]||await op('readonly',s=>s.get(k));if(!b)return null;const r=await as.upload(b);mv[k]='a:'+r.id;rev[mv[k]]=loc[k];try{localStorage.setItem(KM,JSON.stringify(mv))}catch{}return mv[k]},
 async limpia(){for(const k in mv)try{await op('readwrite',s=>s.delete(k))}catch{}},
 // Sin Claude: copias de seguridad y limpieza de fotos que ya no usa nadie
 async todas(ks){const o=[];for(const k of ks){const b=mem[k]||await op('readonly',s=>s.get(k)).catch(()=>null);if(b)o.push([k,b])}return o},
 async repone(k,b){if(!/^l:\w+$/.test(k))throw 0;if(loc[k])return;const c=new Blob([await b.arrayBuffer()],{type:'image/jpeg'});await op('readwrite',s=>s.put(c,k));loc[k]=URL.createObjectURL(c)},
 async purga(us){try{for(const k of await op('readonly',s=>s.getAllKeys()))if(!us.has(k)){await op('readwrite',s=>s.delete(k));delete loc[k]}}catch{}},
 // Reduce y recodifica: la copia guardada no lleva el GPS de la foto original
 async lee(f){const u=typeof f==='string'?f:URL.createObjectURL(f);try{const im=new Image();im.src=u;await im.decode();const r=(m,q)=>new Promise((ok,no)=>{const k=Math.min(1,m/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);c.toBlob(b=>b?ok(b):no(new Error('foto')),'image/jpeg',q)});return{gran:()=>r(2048,.88),mini:()=>r(420,.78),ia:()=>r(1280,.85)}}finally{if(typeof f!=='string')setTimeout(()=>URL.revokeObjectURL(u),2e4)}},
 deData(d){const[h,b]=d.split(','),s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Blob([a],{type:h.slice(5).split(';')[0]})}
}})();
