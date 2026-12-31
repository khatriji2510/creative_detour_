import {products as original} from './original-products.js'
async function load(){
 try{
 const r=await fetch('/api/catalog',{cache:'no-store',signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('Catalogue unavailable')
 const rows=await r.json(), overrides=new Set(rows.map(row=>row.id))
 return [...rows.filter(row=>row.status==='Published').map(row=>row.item),...original.filter(p=>!overrides.has(p.id))]
 }catch(e){
 console.error(e)
 const banner=document.createElement('p')
 banner.style.cssText='background:white;color:black;padding:20px'
 banner.textContent='Could not load products. Please refresh to try again.'
 document.body.prepend(banner)
 throw e
 }
}
export const products=await load()
