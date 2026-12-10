import {readFileSync} from 'node:fs';
const page=process.env.SOLETEST_PAGE||'index';
const root=new URL('../',import.meta.url);
class Element{constructor(sel=''){this.sel=sel;this.innerHTML='';this.textContent='';this.value='';this.hidden=false;this.dataset={};this.style={};this.disabled=false;this.classList={add(){},remove(){},toggle(){return true},contains(){return false}}}addEventListener(){}setAttribute(){}focus(){}replaceChildren(){}querySelector(x){return element(x)}querySelectorAll(x){return []}get checked(){return false}}
const map=new Map();function element(x){if(!map.has(x))map.set(x,new Element(x));return map.get(x)}
globalThis.document={body:{dataset:{page},classList:{add(){},remove(){}}},querySelector:element,querySelectorAll:()=>[],addEventListener:()=>{}};
globalThis.window={addEventListener(){},dispatchEvent(){},lucide:{createIcons(){}}};globalThis.addEventListener=()=>{};
const catalog=JSON.parse(readFileSync(new URL('assets/data/products.json',root)));const selection={id:catalog[0].id,color:catalog[0].colors[0].color,size:catalog[0].colors[0].sizes[0],quantity:2};const memory=new Map();if(['cart','checkout'].includes(page))memory.set('sole-atelier-cart-v1',JSON.stringify([selection]));if(page==='confirmation'){const now=new Date().toISOString();memory.set('sole-atelier-orders-v1',JSON.stringify([{id:'SA-DEMO-TEST',date:now,items:[{...selection,name:catalog[0].name,price:catalog[0].price}],name:'Test User',payment:'cod',area:'dhaka',total:19700}]))}globalThis.localStorage={getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
globalThis.location={search:page==='product'?'?slug=atelier-one':page==='confirmation'?'?id=SA-DEMO-TEST':'',href:''};
globalThis.fetch=async path=>({ok:true,json:async()=>JSON.parse(readFileSync(new URL(path,root)))});
globalThis.CustomEvent=class{};
await import('../assets/js/app.js');
await new Promise(ok=>setTimeout(ok,10));
const content=element('#main-content').innerHTML;
if(content.includes('Unable to load the atelier')||content.length<200)throw Error(`Page render failed: ${page}: ${content.slice(0,180)}`);
console.log('Render OK:',page,content.length,'bytes',content.includes('SOLE ATELIER')?'branded':'');