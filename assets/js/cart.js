import {byId,config,storageGet,storageSet,money,toast} from './core.js';
export const CART_KEY='sole-atelier-cart-v1',COUPON_KEY='sole-atelier-coupon-v1',AREA_KEY='sole-atelier-area-v1',BUY_KEY='sole-atelier-buynow-v1';
let cart=[];
export const itemKey=(id,color,size)=>[id,color,size].join('::');
export function validateLine(x){if(!x||typeof x!=='object')return null;const p=byId(x.id),v=p?.colors.find(c=>c.color===x.color),size=Number(x.size),qty=Number(x.quantity);if(!p||!v||!v.sizes.includes(size)||!Number.isInteger(qty)||qty<=0)return null;return {id:p.id,color:v.color,size,quantity:Math.min(config.maxQuantity,qty)};}
export function initCart(){const saved=storageGet(CART_KEY,[]);const clean=new Map();for(const x of Array.isArray(saved)?saved:[]){const entry=validateLine(x);if(!entry)continue;const k=itemKey(entry.id,entry.color,entry.size);if(clean.has(k))clean.get(k).quantity=Math.min(config.maxQuantity,entry.quantity+clean.get(k).quantity);else clean.set(k,entry)}cart=[...clean.values()];persist();return cart;}
export function getCart(){return cart.map(x=>({...x}))}
export function persist(){storageSet(CART_KEY,cart);window.dispatchEvent(new CustomEvent('cart-change'))}
export function addCart(item){const x=validateLine(item);if(!x){toast('Please select an available colour and size.');return false}const found=cart.find(a=>itemKey(a.id,a.color,a.size)===itemKey(x.id,x.color,x.size));if(found){if(found.quantity+x.quantity>config.maxQuantity){toast(`Limit: ${config.maxQuantity} of each variant.`);return false}found.quantity+=x.quantity}else cart.push(x);persist();toast('Added to your bag.');return true}
export function changeQty(key,delta){const x=cart.find(y=>itemKey(y.id,y.color,y.size)===key);if(!x)return;if(x.quantity+delta<=0)cart=cart.filter(y=>y!==x);else x.quantity=Math.min(config.maxQuantity,x.quantity+delta);persist()}
export function removeItem(key){cart=cart.filter(y=>itemKey(y.id,y.color,y.size)!==key);persist()}
export function setArea(value){storageSet(AREA_KEY,value==='outside'?'outside':'dhaka')}
export function getArea(){return storageGet(AREA_KEY,'dhaka')==='outside'?'outside':'dhaka'}
export function getCoupon(){const c=storageGet(COUPON_KEY,'');return typeof c==='string'?c:''}
export function setCoupon(code){storageSet(COUPON_KEY,code)}
export function lineDetail(x){const p=byId(x.id),v=p?.colors.find(y=>y.color===x.color);return p&&v?{...x,p,v,subtotal:v.price*x.quantity}:null}
export function totals(lines=getCart(),area=getArea(),coupon=getCoupon()){const items=lines.map(validateLine).filter(Boolean).map(lineDetail).filter(Boolean);const subtotal=items.reduce((sum,x)=>sum+x.subtotal,0),free=subtotal>=config.delivery.freeThreshold;const delivery=subtotal===0?0:free?0:Number(config.delivery[area==='outside'?'outside':'dhaka']);const rule=config.coupons[coupon]||null;const eligible=!!rule&&subtotal>=rule.minSubtotal;const discount=eligible?Math.min(rule.maxDiscount??Infinity,rule.type==='percent'?Math.round(subtotal*rule.value/100):rule.value):0;return {items,subtotal,delivery,discount,total:Math.max(0,subtotal+delivery-discount),eligible,rule,free,area,coupon};}
export function buyNow(item){const x=validateLine(item);if(!x){toast('Choose an available colour and size first.');return false}try{sessionStorage.setItem(BUY_KEY,JSON.stringify(x));location.href='checkout.html?mode=buy';return true}catch{toast('Could not prepare checkout.');return false}}
export function getCheckoutLines(){if(new URLSearchParams(location.search).get('mode')==='buy'){let x;try{x=JSON.parse(sessionStorage.getItem(BUY_KEY)||'null')}catch{}const y=validateLine(x);return y?[y]:[]}return getCart()}
export const fmtSummary=x=>`${money(x.subtotal)} + ${money(x.delivery)} delivery − ${money(x.discount)} discount`;