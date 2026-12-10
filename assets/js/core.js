/** SOLE ATELIER shared data and helpers. No dependency on a backend. */
export let products=[],config={};
export const $=(selector,root=document)=>root.querySelector(selector);
export const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const money=n=>'৳'+Math.round(Number(n)||0).toLocaleString('en-BD');
export const file=page=>`${page}.html`;
export const byId=id=>products.find(p=>p.id===id);
export const bySlug=slug=>products.find(p=>p.slug===slug);
export const purl=p=>`product.html?slug=${encodeURIComponent(p.slug)}`;
export const firstVariant=p=>p.colors[0];
export const unique=xs=>[...new Set(xs)];
export function storageGet(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return value??fallback}catch{return fallback}}
export function storageSet(key,val){try{localStorage.setItem(key,JSON.stringify(val));return true}catch{return false}}
export function storeRemove(key){try{localStorage.removeItem(key)}catch{}}
export async function loadData(){const r=await Promise.all([fetch('assets/data/products.json'),fetch('assets/data/store-config.json')]);if(r.some(x=>!x.ok))throw Error('Cannot load catalog. Start a local HTTP server (see README).');[products,config]=await Promise.all(r.map(x=>x.json()));if(!Array.isArray(products)||!products.length||!config.delivery)throw Error('Catalog configuration invalid.');}
export function toast(message){const zone=$('#toast-zone');if(!zone)return;const el=document.createElement('div');el.className='toast';el.textContent=message;zone.append(el);setTimeout(()=>el.remove(),4500)}
let oldFocus;
export function dialog(markup){const root=$('#modal-root');if(!root)return;oldFocus=document.activeElement;root.innerHTML=`<div class="modal-backdrop" data-dismiss="modal"><div role="dialog" aria-modal="true" aria-label="Information dialog" class="modal"><button class="modal-close" aria-label="Close dialog" type="button" data-close>×</button>${markup}</div></div>`;document.body.classList.add('lock');const modal=$('.modal',root),close=$('[data-close]',root);close.focus();const key=e=>{if(e.key==='Escape')end();if(e.key==='Tab'){const focusable=$$('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])',modal).filter(x=>!x.disabled);if(!focusable.length)return;const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}};function end(){root.replaceChildren();document.body.classList.remove('lock');document.removeEventListener('keydown',key);oldFocus?.focus?.()}document.addEventListener('keydown',key);close.onclick=end;root.onclick=e=>{if(e.target===root.firstElementChild)end()};return end}
export const image=(variant)=>variant?.images?.[0]?.src||'assets/images/favicon.svg';