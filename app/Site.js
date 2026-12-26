'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {INFO,MENU,PAGES} from './data';
const wa=t=>window.open(`https://wa.me/${INFO.wa}?text=${encodeURIComponent(t)}`,'_blank');
const Plate=({id,big})=><div className={'plate'+(big?' big':'')} role="img" aria-label={id.replaceAll('-',' ')} style={{backgroundImage:`url(/food/${id}.jpg)`}}/>;
const DECO=['🌶️','🌿','🧄','🧅','🍅','🍋','⭐','🫚'];
const Deco=()=><div className="deco" aria-hidden="true">{Array.from({length:16},(_,i)=><span key={i} style={{top:`${4+i*6}%`,[i%2?'right':'left']:`${1+i%3*2}%`,'--s':((i%4)+1)*.07}}>{DECO[i%8]}</span>)}</div>;
const Head=({t,s})=><header className="head"><h2>{t}</h2><p>{s}</p></header>;
function Form({title,fields,extra='',onSent}){
 return <form className="form" onSubmit={e=>{e.preventDefault();const d=[...new FormData(e.target)].map(([k,v])=>`${k}: ${v}`);wa([title,...d,extra].join('\n'));onSent?.()}}>
  {fields.map(([n,t])=><label key={n}>{n}{t==='area'?<textarea name={n}/>:<input name={n} type={t} required pattern={t==='tel'?'[0-9+ \\-]{10,15}':undefined} min={t==='number'?1:undefined}/>}</label>)}
  <button className="btn">Send on WhatsApp</button></form>}
export default function Site({page}){
 const [cart,setCart]=useState({}),[cat,setCat]=useState('All'),[q,setQ]=useState(''),[open,setOpen]=useState(false),[sent,setSent]=useState(false),[zoom,setZoom]=useState(null),[tab,setTab]=useState('Biryani');
 useEffect(()=>{
  const move=()=>document.documentElement.style.setProperty('--y',window.scrollY);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.1});
  document.querySelectorAll('.head,.grid>*,.hero>*,.box,.sub').forEach(el=>{el.classList.add('rv');io.observe(el)});
  move();addEventListener('scroll',move,{passive:true});
  return()=>{io.disconnect();removeEventListener('scroll',move)}
 },[page,tab,cat,q]);
 useEffect(()=>{try{setCart(JSON.parse(localStorage.cart||'{}'))}catch{}},[]);
 const qty=(id,n)=>setCart(c=>{const x={...c,[id]:(c[id]||0)+n};if(x[id]<1)delete x[id];try{localStorage.cart=JSON.stringify(x)}catch{};return x});
 const lines=MENU.filter(m=>cart[m.id]),total=lines.reduce((s,m)=>s+m.price*cart[m.id],0),count=lines.reduce((s,m)=>s+cart[m.id],0);
 const cards=list=><div className="grid">{list.map(m=><article key={m.id}><Plate id={m.id}/><small>{m.cat}</small><h3>{m.name}</h3><p>{m.desc}</p><b>Rs. {m.price.toLocaleString()}</b><button className="btn" onClick={()=>qty(m.id,1)}>{cart[m.id]?`Added (${cart[m.id]})`:'Add to cart'}</button></article>)}</div>;
 const menu=()=>{const list=MENU.filter(m=>(cat==='All'||m.cat===cat)&&m.name.toLowerCase().includes(q.toLowerCase()));return <><input className="search" placeholder="Search dishes" aria-label="Search dishes" value={q} onChange={e=>setQ(e.target.value)}/><div className="tabs">{['All',...new Set(MENU.map(m=>m.cat))].map(c=><button key={c} className={c===cat?'on':''} onClick={()=>setCat(c)}>{c}</button>)}</div>{list.length?cards(list):<p className="head">No dish found. Try another word.</p>}</>};
 const gallery=(n=9)=><div className="grid">{['chicken-biryani','beef-pulao','preparation','shop','chef','kitchen','catering','special-biryani','chicken-pulao'].slice(0,n).map(g=><button className="shot" key={g} onClick={()=>setZoom(g)}><Plate id={g}/>{g.replaceAll('-',' ')}</button>)}</div>;
 const contact=<div className="head"><p>{INFO.name}</p><p><a className="btn" href={'tel:'+INFO.phone}>Call {INFO.phone}</a> <a className="btn" href={'tel:'+INFO.alt}>Call {INFO.alt}</a> <button className="btn" onClick={()=>wa('Assalam o Alaikum!')}>WhatsApp us</button></p></div>;
 const catering=<><Head t="Catering & events" s="Weddings, family gatherings, birthdays, corporate events and large orders."/>{cards(MENU.filter(m=>m.cat==='Catering Packages'))}</>;
 return <>
 <nav><Link href="/" className="logo"><img src="https://cdn.builder.io/api/v1/image/assets%2F0e5f2244cd964ef881fc1bd41b5b1cc8%2Fcf74d891f2ae46f6ab32e5ca483026a7?format=webp&width=800&height=1200" alt="Naseeb Biryani & Pakwan Center"/></Link><button className="burger" aria-label="Menu" onClick={()=>setOpen(!open)}>☰</button><div className={open?'links open':'links'}>{Object.entries(PAGES).map(([k,v])=><Link key={k} href={'/'+k} onClick={()=>setOpen(false)} aria-current={k===page?'page':undefined}>{v}</Link>)}<Link className="btn" href="/order">Cart ({count})</Link></div></nav>
 <Deco/><main>
 {!page&&<><section className="hero"><div><h1>Taste the Tradition, Experience the Real Biryani.</h1><p>Naseeb Biryani & Pulao Center serves Pakistani biryani, pulao and catering for every occasion.</p><p lang="ur">اصلی ذائقہ، دیسی روایت</p><Link className="btn" href="/order">Order now</Link> <Link className="btn line" href="/menu">Explore our menu</Link></div><Plate id="hero" big/></section>
  <Head t="What’s on our plate" s="Popular picks, ready to add to your cart."/><div className="tabs">{['Biryani','Pulao','Deals'].map(t=><button key={t} className={t===tab?'on':''} onClick={()=>setTab(t)}>{t}</button>)}</div>{cards(MENU.filter(m=>tab==='Deals'?['Family Deals','Rice Platters','Catering Packages'].includes(m.cat):m.cat.includes(tab)).slice(0,3))}
  <Head t="Why choose us" s="Traditional Pakistani taste, simple WhatsApp ordering and catering for large gatherings."/>
  <section className="hero"><Plate id="family-deal" big/><div><h2>Family deal</h2><p>Rice for four with raita and salad, Rs. 1,500 (sample offer).</p><button className="btn" onClick={()=>qty('family-deal',1)}>Add to cart</button></div></section>
  <section className="hero"><Plate id="special-biryani" big/><div><h2>Let’s see what others say</h2><blockquote>Your customer’s review will appear here.</blockquote><p>Sample space, waiting for a real review.</p></div></section>{catering}<Head t="From our gallery" s="A look at our food."/>{gallery(3)}<Head t="Contact us" s="Call or message to order."/>{contact}<section className="sub head"><h2>Fresh deals on your WhatsApp</h2><p>Message us to ask about today’s offers.</p><button className="btn" onClick={()=>wa('Please send me today’s deals.')}>Ask for deals</button></section></>}
 {page==='menu'&&<><Head t="Our menu" s="Sample prices, please confirm when ordering."/>{menu()}</>}
 {page==='order'&&<><Head t="Order online" s="Build your cart, then confirm on WhatsApp. Delivery and payment are confirmed by the restaurant."/>{menu()}<section className="box"><h2>Order summary</h2>{!lines.length&&<p>{sent?'WhatsApp opened. Press send there to place your order.':'Your cart is empty. Add a dish above.'}</p>}{lines.map(m=><div className="row" key={m.id}><span>{m.name}</span><button aria-label="Less" onClick={()=>qty(m.id,-1)}>−</button>{cart[m.id]}<button aria-label="More" onClick={()=>qty(m.id,1)}>+</button><b>Rs. {m.price*cart[m.id]}</b><button onClick={()=>qty(m.id,-cart[m.id])}>Remove</button></div>)}<h3>Subtotal: Rs. {total.toLocaleString()}</h3>{!!lines.length&&<Form title="New order" fields={[['Name','text'],['Phone','tel'],['Address','text'],['Instructions','area']]} extra={[...lines.map(m=>`${cart[m.id]} x ${m.name} = Rs. ${m.price*cart[m.id]}`),`Total: Rs. ${total}`].join('\n')} onSent={()=>setSent(true)}/>}</section></>}
 {page==='about'&&<><section className="hero"><div><h1>About us</h1><h3>Our story</h3><p>Naseeb Biryani & Pulao Center is a Pakistani food business built around two favourites: biryani and pulao.</p><h3>Our food philosophy</h3><p>Traditional flavour, generous plates and rice worth sharing.</p><h3>Our commitment</h3><p>We aim for fresh ingredients, clean preparation and consistent taste.</p></div><Plate id="chef" big/></section><Plate id="shop" big/></>}
 {page==='catering'&&<>{catering}<Head t="Event inquiry" s="Tell us about your event."/><Form title="Catering inquiry" fields={[['Name','text'],['Phone','tel'],['Guests','number'],['Event date','date'],['Location','text'],['Details','area']]}/></>}
 {page==='gallery'&&<><Head t="Gallery" s="Tap a plate to enlarge."/>{gallery()}</>}
 {page==='contact'&&<><Head t="Contact us" s="We’re a call or message away."/>{contact}<Form title="Website message" fields={[['Name','text'],['Phone','tel'],['Message','area']]}/><div className="head"><p>Address: {INFO.address||'To be added'}</p><p>Opening hours: {INFO.hours||'To be added'}</p>{INFO.maps?<iframe title="Map" src={INFO.maps}/>:<p>Map will appear once the location is added.</p>}<p>{Object.entries(INFO.social).map(([k,v])=>v?<a key={k} href={v}>{k} </a>:<span key={k}>{k} (soon) </span>)}</p></div></>}
 </main>
 <footer><div><h3>{INFO.name}</h3><p lang="ur">نصیب بریانی اینڈ پلاؤ سینٹر</p></div><div><h3>Explore</h3>{Object.entries(PAGES).map(([k,v])=><Link key={k} href={'/'+k}>{v}</Link>)}</div><div><h3>Order</h3><a href={'tel:'+INFO.phone}>{INFO.phone}</a><a href={'tel:'+INFO.alt}>{INFO.alt}</a></div></footer>
 <button className="wa" onClick={()=>wa('Assalam o Alaikum, I want to order.')}>WhatsApp</button>
 {zoom&&<div className="light" role="dialog" onClick={()=>setZoom(null)}><Plate id={zoom} big/><button className="btn">Close</button></div>}
 </>}
