import React,{useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
import items from './products.json';
import emblem from './images/emblem.png';
const pics=import.meta.glob('./images/p/*.jpg',{eager:true,import:'default'});
const img=p=>pics[`./images/p/${p.id}.jpg`];
const CATS=['Chutneys','Podis','Chips','Fruit','Kids','Crunchies','Pita','Sticks','Bombolonis','Dragées','Choconut'];
const LABEL={Chips:'Veg Chips',Fruit:'Dried Fruit',Kids:'Kids Snacks',Pita:'Pita Pockets',Sticks:'Spicy Sticks',Choconut:'Choconut Sticks'};
items.forEach(p=>{if(p.off)p.prices=p.prices.map(v=>{const d=Math.round(v*(1-p.off/100));(p.mrp=p.mrp||[]).push(v);return d})});
const Veg=({v})=><i className={'veg'+(v?'':' non')} title={v?'Veg':'Non-veg'}/>;
const lb=c=>LABEL[c]||c;
const STEPS=['Confirmed','Preparing','Out for delivery','Delivered'];
const TIPS=[['Start with breakfast','Pair idli or dosa with a protein source such as sambar or peanut chutney.'],['Mind the portion','A small handful of nuts is a sensible snack portion.'],['Store it right','Keep fresh chutneys refrigerated and podis in an airtight jar with a dry spoon.'],['Kids and nuts','Whole nuts, seeds and foxnuts can choke young children. Avoid whole pieces under age 5.'],['Treats are treats','Enjoy bombolonis and coated nuts now and then, as they contain added sugar.'],['Drink water','Keep water handy through the day, especially with spicy food.'],['Add colour','Serve vegetables or fruit alongside your tiffin.'],['Read labels','Check salt, sugar and allergens before choosing a snack.'],['Go easy on oil and ghee','A teaspoon with podi is often enough.']];
const OFFERS=[['10% OFF','On orders of ₹499 or more','Chutneys'],['Podi favourites','10 flavours from ₹40','Podis'],['Snack time','Healthy snacks from ₹79','Crunchies'],['Sweet treat','Box of 4 bombolonis from ₹129','Bombolonis']];
// Paste the public download link of your APK between the quotes.
const SHARE_LINK='';
const share='https://wa.me/?text='+encodeURIComponent('Try the AAHRA app: chutneys, podis and healthy snacks. Good food. Better mornings. '+(SHARE_LINK||'Ask me for the download link.'));
function useSaved(k,d){const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}});useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},[k,v]);return [v,set];}

function App(){
 const [splash,setSplash]=useState(true),[page,setPage]=useState('Home'),[menu,setMenu]=useState(false),[cat,setCat]=useState('Chutneys'),[q,setQ]=useState(''),[sel,setSel]=useState(null),[toast,setToast]=useState('');
 const [cart,setCart]=useSaved('cart7',{}),[orders,setOrders]=useSaved('orders',[]);
 const [offer,setOffer]=useState(0);useEffect(()=>{const t=setInterval(()=>setOffer(o=>(o+1)%OFFERS.length),3000);return()=>clearInterval(t)},[]);
 const [wish,setWish]=useSaved('wish7',[]),[diet,setDiet]=useState('All');const fav=id=>setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
 const [form,setForm]=useState({name:'',phone:'',address:'',pay:'Cash on Delivery'});
 useEffect(()=>{setTimeout(()=>setSplash(false),3200);history.replaceState('Home','');const back=e=>{setPage(e.state||'Home');setMenu(false)};addEventListener('popstate',back);return()=>removeEventListener('popstate',back)},[]);
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),1600);return()=>clearTimeout(t)},[toast]);
 const go=p=>{if(p!==page)history.pushState(p,'');setPage(p);setMenu(false);scrollTo(0,0)};
 const lines=Object.entries(cart).map(([k,n])=>{const [id,i]=k.split('-').map(Number);const p=items[id];return{k,p,i,n}});
 const count=lines.reduce((a,l)=>a+l.n,0),total=lines.reduce((a,l)=>a+l.n*l.p.prices[l.i],0),off=total>=499?Math.round(total*.1):0,pay=total-off;
 const qty=(k,n)=>setCart(c=>{const x={...c};if(n>0)x[k]=n;else delete x[k];return x});
 const add=(p,i)=>{const k=p.id+'-'+i;qty(k,(cart[k]||0)+1);setToast(p.name+' added')};
 const shop=c=>{setCat(c);setQ('');go('Products')};
 const place=()=>{if(!form.name.trim()||!/^\d{10}$/.test(form.phone)||!form.address.trim())return setToast('Enter name, 10-digit mobile and address');setOrders([{no:'AAH'+Date.now().toString().slice(-6),total:pay,pay:form.pay,date:new Date().toLocaleDateString('en-IN')},...orders]);setCart({});go('Placed')};
 const list=items.filter(p=>!p.hide&&(diet==='All'||p.veg===(diet==='Veg'))&&(q?(p.name+lb(p.cat)).toLowerCase().includes(q.toLowerCase()):p.cat===cat));
 const grid=l=><div className="grid">{l.map(p=><Card key={p.id} p={p} cart={cart} wished={wish.includes(p.id)} fav={fav} add={add} qty={qty} open={()=>setSel({p,i:0})}/>)}</div>;
 const title=t=><h1>{t}</h1>;
 const last=orders[0];
 return <>
 {splash&&<div className="splash"><div className="float">{[0,11,21,38,62,80].map((n,x)=><img key={n} src={img(items[n])} style={{'--x':x}} alt=""/>)}</div><div className="ring"><img src={emblem} alt=""/></div><b>AAHRA</b><span>Good food. Better mornings.</span><div className="bar"><i/></div></div>}
 <div className="top"><header><button onClick={()=>setMenu(true)} aria-label="Menu">☰</button><div className="brand" onClick={()=>go('Home')}><img src={emblem} alt=""/>AAHRA</div><button onClick={()=>go('Cart')} aria-label="Cart">🛒{count>0&&<i key={count}>{count}</i>}</button></header><div className="tagline">🌿 Good food. Better mornings. 🌿</div></div>
 {menu&&<div className="shade" onClick={()=>setMenu(false)}><aside onClick={e=>e.stopPropagation()}>{[['Home','Home'],['All categories','Products'],['My cart','Cart'],['My orders','Account'],['Wishlist','Wishlist'],['Healthy tips','Tips'],['About','About']].map(([t,p])=><button key={t} onClick={()=>go(p)}>{t}</button>)}<a className="share" href={share} target="_blank">Share app on WhatsApp</a></aside></div>}
 <main key={page}>
 {page==='Home'&&<><section className="hero offer" key={offer} onClick={()=>shop(OFFERS[offer][2])}><h2>{OFFERS[offer][0]}</h2><p>{OFFERS[offer][1]}</p><span className="primary pulse">Shop now →</span></section><div className="tip" onClick={()=>go('Tips')}>💡 {TIPS[offer%TIPS.length][1]}</div>
  <div className="cats">{CATS.map(c=><button key={c} onClick={()=>shop(c)}><img src={img(items.find(p=>p.cat===c))} alt=""/>{lb(c)}</button>)}</div>
  <a className="share" href={share} target="_blank">📲 Share AAHRA on WhatsApp</a><h3>Bestsellers</h3>{grid(['Coconut Chutney','Idli Podi','Vanilla Custard','Beetroot Chips'].map(n=>items.find(p=>p.name===n)))}</>}
 {page==='Products'&&<><input className="search" placeholder="Search all products" value={q} onChange={e=>setQ(e.target.value)}/><div className="tabs">{CATS.map(c=><button key={c} className={!q&&cat===c?'on':''} onClick={()=>{setCat(c);setQ('')}}>{lb(c)}</button>)}</div><div className="diet">{['All','Veg','Non-veg'].map(d=><button key={d} className={diet===d?'on':''} onClick={()=>setDiet(d)}>{d!=='All'&&<Veg v={d==='Veg'}/>}{d}</button>)}</div>{grid(list)}{!list.length&&<p>No products found.</p>}</>}
 {page==='Cart'&&<>{title('My cart')}{!lines.length?<div className="box"><p>Your cart is empty.</p><button className="primary" onClick={()=>go('Products')}>Browse products</button></div>:<>{lines.map(l=><div className="row" key={l.k}><img src={img(l.p)} alt=""/><div><b>{l.p.name}</b><small>{l.p.packs[l.i]} · ₹{l.p.prices[l.i]}</small></div><div className="qty"><button onClick={()=>qty(l.k,l.n-1)}>−</button>{l.n}<button onClick={()=>qty(l.k,l.n+1)}>+</button></div></div>)}<p className="tip">{off?`🎉 You saved ₹${off}`:`Add ₹${499-total} more to get 10% off`}</p><div className="total"><span>Total</span><b>₹{pay}</b></div><button className="primary full" onClick={()=>go('Checkout')}>Checkout</button></>}</>}
 {page==='Checkout'&&<>{title('Checkout')}{[['name','Your name'],['phone','Mobile number'],['address','Delivery address']].map(([k,t])=><input key={k} placeholder={t} inputMode={k==='phone'?'numeric':'text'} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}/>)}
  <h3>Payment (demo)</h3>{['Cash on Delivery','UPI (demo)','Card (demo)'].map(m=><label className="pay" key={m}><input type="radio" checked={form.pay===m} onChange={()=>setForm({...form,pay:m})}/>{m}</label>)}
  <p className="note">Demo only. No money is taken and no order is sent.</p><button className="primary full" disabled={!count} onClick={place}>Place demo order · ₹{pay}</button></>}
 {page==='Placed'&&last&&<div className="box"><div className="tick">✓</div><h1>Order placed!</h1><p>Order {last.no} · ₹{last.total}<br/>{last.pay}</p><p className="note">Demo order only.</p><button className="primary" onClick={()=>go('Status')}>Delivery status</button></div>}
 {page==='Status'&&<>{title('Delivery status')}{last?<div className="box"><p>Order {last.no}</p><ol>{STEPS.map((s,i)=><li key={s} className={i<2?'done':''}>{s}</li>)}</ol><p className="note">Sample status, not live tracking.</p></div>:<p>No orders yet.</p>}</>}
 {page==='Wishlist'&&<>{title('Wishlist')}{wish.length?grid(wish.map(i=>items[i]).filter(p=>!p.hide)):<div className="box"><p>Your wishlist is empty.</p><button className="primary" onClick={()=>go('Products')}>Browse products</button></div>}</>}
{page==='Tips'&&<>{title('Healthy tips')}{TIPS.map(([a,b])=><div className="box left" key={a}><b>{a}</b><p>{b}</p></div>)}</>}
 {page==='Account'&&<>{title('My account')}<h3>My orders</h3>{orders.length?orders.map(o=><div className="box left" key={o.no}><b>{o.no}</b><p>{o.date} · ₹{o.total} · {o.pay}</p></div>):<p>No orders yet.</p>}</>}
 {page==='About'&&<>{title('About AAHRA')}<div className="box left"><p>Good food. Better mornings. AAHRA offers chutneys, podis, chips, kids snacks, pita pockets, sticks, bombolonis and dragées.</p><p>Some products contain nuts, peanuts, sesame, milk, gluten, egg, fish or meat. Please ask before ordering if you have an allergy.</p><p>This is a demo version. Contact details and FSSAI number to be added.</p></div></>}
 </main>
 <nav>{[['⌂','Home'],['▦','Products'],['🛒','Cart'],['♙','Account']].map(([i,p])=><button key={p} className={page===p?'on':''} onClick={()=>go(p)}>{i}<span>{p==='Products'?'Categories':p}</span></button>)}</nav>
 {sel&&<div className="shade end" onClick={()=>setSel(null)}><div className="sheet" onClick={e=>e.stopPropagation()}><img src={img(sel.p)} alt=""/><h2><Veg v={sel.p.veg}/> {sel.p.name}</h2><p>{lb(sel.p.cat)}</p><Buy p={sel.p} i={sel.i} set={i=>setSel({...sel,i})} n={cart[sel.p.id+'-'+sel.i]||0} add={()=>add(sel.p,sel.i)} change={v=>qty(sel.p.id+'-'+sel.i,v)}/><p><b>₹{sel.p.prices[sel.i]}</b></p><p className="note">Ingredients and shelf life: to be confirmed.</p><button className="primary full" onClick={()=>setSel(null)}>Done</button></div></div>}
 {toast&&<div className="toast">{toast}</div>}
 </>;
}
function Card({p,cart,add,qty,open,wished,fav}){const [i,set]=useState(0);const k=p.id+'-'+i,n=cart[k]||0;return <article><Veg v={p.veg}/>{p.off>0&&<mark>{p.off}% OFF</mark>}<img src={img(p)} alt={p.name} onClick={open}/><button className={'heart'+(wished?' on':'')} aria-label="Wishlist" onClick={()=>fav(p.id)}>{wished?'♥':'♡'}</button><h4>{p.name}</h4>{p.sample&&<small className="note">Sample price</small>}<b className="price">{p.off>0&&<s>₹{p.mrp[i]}</s>} ₹{p.prices[i]}</b><Buy p={p} i={i} set={set} n={n} add={()=>add(p,i)} change={v=>qty(k,v)}/></article>}
function Buy({p,i,set,n,add,change}){return <div className="buy"><select aria-label="Weight" value={i} onChange={e=>set(+e.target.value)}>{p.packs.map((w,x)=><option key={w} value={x}>{w}</option>)}</select>{n?<span><button onClick={()=>change(n-1)}>−</button><em key={n}>{n}</em><button onClick={()=>change(n+1)}>+</button></span>:<button className="go" onClick={add}>ADD +</button>}</div>}
createRoot(document.getElementById('root')).render(<App/>);
