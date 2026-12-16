import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import './style.css'

const SITE_NAME='Navarah Food Products'
const instagram='https://www.instagram.com/navarahthodupuzha/'
const defaultImage='/catalog/collection_01_flatlay_snack_range.webp'

const photos=["/catalog/01_jaggery_chips_with_cashews.webp","/catalog/02_rainbow_sugar_balls.webp","/catalog/03_groundnut_jaggery_balls.webp","/catalog/04_maroon_glazed_chips.webp","/catalog/05_red_groundnut_balls.webp","/catalog/06_yellow_orange_sweet_pieces.webp","/catalog/07_red_white_sugar_nests.webp","/catalog/08_dark_millet_balls.webp","/catalog/09_orange_jaggery_balls.webp","/catalog/10_yellow_sev_with_nuts.webp","/catalog/11_reddish_brown_peanut_clusters.webp","/catalog/12_orange_sev.webp","/catalog/13_golden_ring_murukku.webp","/catalog/14_pink_sugar_squares.webp","/catalog/15_colourful_sugar_pieces.webp"]
const spiceStart = photos.length
photos.push(...['16_cardamom','17_black_pepper','18_cloves','19_cumin'].map(name => '/catalog/' + name + '.webp'))
const names=photos.map(url=>url.split('/').pop().slice(3,-5).replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase()))
const products=names.map(name=>'/product/'+name.toLowerCase().replaceAll(' ','-'))
const productInfo=[
 {description:'Crisp, wafer-thin chips coated in rich jaggery and finished with roasted cashew pieces. A moreish sweet snack with the deep caramel flavour of Kerala jaggery.'},
 {description:'Colourful, bite-sized sugar balls with a crunchy shell and a sweet, melt-in-the-mouth centre. A cheerful treat for children and grown-ups alike.'},
 {description:'Crunchy roasted groundnuts bound together with wholesome jaggery. A classic Kerala sweet with a nutty, caramel taste in every bite.'},
 {description:'Thin chips in a glossy, deep maroon glaze — crisp, sweet and lightly caramelised for a satisfying crunch.'},
 {description:'Roasted groundnut clusters in a bright red sugar coating. Crunchy, nutty and perfectly poppable.'},
 {description:'Sunny yellow and orange sweet pieces with a smooth, sugary finish. A colourful festive sweet to share.'},
 {description:'Delicate nest-shaped sweets in red and white with a crisp sugar exterior. Eye-catching on any festive sweet platter.'},
 {description:'Wholesome millet balls with an earthy, roasted flavour and a light sweetness. A traditional-style snack in a satisfying bite.'},
 {description:'Golden-orange jaggery sweets with a smooth, rich sweetness and a gentle crunch.'},
 {description:'Fine, crisp yellow sev tossed with crunchy nuts and a savoury seasoning. The perfect tea-time nibble.'},
 {description:'Roasted peanuts set in crisp reddish-brown sugar clusters — crunchy, nutty and lightly sweet.'},
 {description:'Fine, crisp orange sev with a savoury-spiced kick. Enjoy it straight from the pack or as a crunchy topping.'},
 {description:'Golden, ring-shaped murukku with a crisp bite and classic savoury flavour — a tea-time favourite made in small batches.'},
 {description:'Pink sugar squares with a crisp, sugary coating and a sweet, crumbly centre.'},
 {description:'An assortment of colourful sugar pieces — bright, sweet and fun to share.'},
 {description:'Whole green cardamom pods with a fresh, aromatic fragrance. Perfect for chai, biryani, sweets and festive baking.'},
 {description:'Whole black peppercorns with a bold, warming heat. A kitchen essential for rasam, curries and marinades.'},
 {description:'Whole dried cloves with a rich, sweet-spicy aroma. Ideal for garam masala, biryani and warm drinks.'},
 {description:'Whole cumin seeds with an earthy, nutty fragrance. A staple for tempering dals, curries and spice blends.'}
]
const categoryOf=index=>index>=spiceStart?'Whole spices':'Sweets & savouries'
const altText=index=>`Navarah ${names[index]} — traditional Kerala ${index>=spiceStart?'whole spice':'sweet or savoury'}`
const menu={Home:'/',Products:'/shop-all',About:'/about',Contact:'/contact',FAQ:'/faq',Instagram:instagram}
const legal={Privacy:'/privacy',Terms:'/terms'}
const path=location.pathname.replace(/\/$/,'')||'/home-01'

const siteOrigin=()=>typeof location!=='undefined'&&typeof location.origin==='string'&&/^https?:\/\//.test(location.origin)?location.origin:''
const absUrl=url=>siteOrigin()?siteOrigin()+url:url
const clip=(text,limit=155)=>text.length<=limit?text:text.slice(0,limit-1).replace(/\s+\S*$/,'')+'…'

function Brand(){return <img className="brand-logo" src="/navarah-logo.svg" alt="Navarah Food Products"/>}
function Links({extra=false}){return <nav aria-label={extra?'Footer':'Main'}>{Object.entries(extra?{...menu,...legal}:menu).map(([name,url])=><a href={url} key={name}>{name}</a>)}</nav>}
function Browse({label='Browse products',alt=false}){return <a className={'btn'+(alt?' alt':'')} href="/shop-all">{label}</a>}
const igIcon=<svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>
function Enquire({label='Order on Instagram',alt=false}){return <a className={'btn'+(alt?' alt':'')} href={instagram} target="_blank" rel="noopener noreferrer">{label}{igIcon}</a>}
function Photo({index,eager=false}){return <img src={photos[index]} alt={altText(index)} loading={eager?'eager':'lazy'} decoding="async"/>}
function Crumbs({name}){return <nav className="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{name}</span></nav>}

function ProductGroup({spices = false}) {
 const group = spices ? products.slice(spiceStart) : products.slice(0, spiceStart)
 return <section className={spices ? 'spices' : ''} id={spices ? 'spices' : 'snacks'}>
   <h2>{spices ? 'Whole spices' : 'Sweets & savouries'}</h2>
   <p className="section-lead">{spices?'Whole cardamom, black pepper, cloves and cumin, chosen for everyday Kerala cooking and festive spice blends.':'From jaggery-coated chips and groundnut balls to crisp murukku and colourful sugar sweets, our snacks are prepared in small batches in Thodupuzha.'}</p>
   <div className="grid">{group.map(url => {
     const index = products.indexOf(url)
     return <a key={url} href={url} aria-label={`View ${names[index]}`}><Photo index={index}/><h3>{names[index]}</h3></a>
   })}</div>
 </section>
}

function Lineup(){
 const [index,setIndex]=useState(0)
 const start=useRef(0)
 const step=offset=>setIndex(current=>(current+offset+photos.length)%photos.length)
 return <section><h2>The collection</h2><p className="section-lead">Swipe or use the arrows to explore Navarah sweets, savouries and whole spices.</p><Browse/><div className="wheel" onPointerDown={event=>start.current=event.clientX} onPointerUp={event=>{const delta=event.clientX-start.current;if(Math.abs(delta)>35)step(-Math.sign(delta))}}>
 {photos.map((url,i)=>{const distance=(i-index+photos.length+Math.floor(photos.length/2))%photos.length-Math.floor(photos.length/2)
 return <div key={url} style={{transform:'translate('+distance*90+'%,'+distance**2*9+'%) rotate('+(distance*22-5)+'deg)',opacity:Math.abs(distance)>2?0:1,zIndex:4-Math.abs(distance)}}><Photo index={i}/></div>})}
 <button aria-label="Previous product" onClick={()=>step(-1)}>←</button><button aria-label="Next product" onClick={()=>step(1)}>→</button></div>
 <h3>{names[index]}</h3><div className="cta-row"><a className="btn" href={products[index]}>View product</a><Enquire alt/></div></section>
}

function About(){
 return <section className="page"><Crumbs name="About"/><span className="eyebrow">About Navarah</span><h1>Our story</h1>
 <p>Navarah Food Products is a small-batch kitchen in Thodupuzha, Idukki district, Kerala, making traditional sweets, savouries and whole spices the way they were meant to taste — with care, patience and honest ingredients.</p>
 <img className="collection" src="/catalog/collection_02_flatlay_golden_snacks.webp" alt="Navarah golden snack assortment with traditional Kerala sweets and savouries" loading="lazy" decoding="async"/>
 <p>From jaggery sweets and crunchy murukku to hand-picked cardamom, pepper, cloves and cumin, every batch is prepared in small quantities so it reaches you fresh. It is the taste of home, shared with our neighbours in Thodupuzha and now with you.</p>
 <div className="info-grid three">
  <article><h3>Small-batch kitchen</h3><p>We prepare sweets, savouries and spice packs in small batches so every order reaches you fresh and full of flavour.</p></article>
  <article><h3>Traditional recipes</h3><p>Our range draws on familiar Kerala favourites — jaggery sweets, groundnut balls, murukku and sev — made the way they should be.</p></article>
  <article><h3>Whole spices</h3><p>Everyday essentials like cardamom, black pepper, cloves and cumin, selected to bring aroma and warmth to your kitchen.</p></article>
 </div>
 <div className="cta-row"><Browse label="Explore all products"/><Enquire alt/></div></section>
}

function Contact(){
 return <section className="page"><Crumbs name="Contact"/><span className="eyebrow">Contact Navarah</span><h1>Contact us</h1>
 <p>Orders, bulk enquiries and questions are all handled through our Instagram direct messages. Send us a note and we will get back to you.</p>
 <div className="info-grid three">
  <article><h3>Order on Instagram</h3><p>Message us at <strong>@navarahthodupuzha</strong> to place an order or ask about availability, prices and delivery.</p></article>
  <article><h3>Where we are</h3><p>Navarah Food Products, Thodupuzha, Idukki district, Kerala, India. Local delivery and shipping options are confirmed on Instagram.</p></article>
  <article><h3>Bulk &amp; festive orders</h3><p>Planning a celebration, gift box or shop order? Tell us the quantity and products you need and we will put together an order for you.</p></article>
 </div>
 <div className="cta-row"><Enquire/><Browse label="See our products" alt/></div></section>
}

const faqs=[
 ['How do I place an order?','Message us on Instagram with the products and quantities you would like. We will confirm availability, price and delivery details with you there.'],
 ['Do you deliver?','We are based in Thodupuzha, Kerala. Delivery and shipping options depend on your location — message us on Instagram and we will help you arrange it.'],
 ['Do you take bulk or wholesale orders?','Yes. For festive boxes, shops, events or wholesale quantities, send us a direct message on Instagram and we will put together an order for you.'],
 ['Do you make festive gift boxes?','We can help you choose a mix of sweets, savouries and spices for festivals, gifting or family gatherings. Message us with your budget and preferences.'],
 ['How fresh are the products?','Our sweets, savouries and spices are prepared in small batches, so they reach you as fresh as possible.'],
 ['How should I store my order?','Keep sweets and savouries in an airtight container in a cool, dry place, and store whole spices away from direct sunlight.'],
 ['What about allergens?','Our products may contain nuts, milk, sesame and other common allergens, and are prepared in a kitchen that handles them. Please ask us before ordering if you have allergies.']
]
function FAQ(){
 return <section className="page"><Crumbs name="FAQ"/><span className="eyebrow">Good to know</span><h1>Frequently asked questions</h1>
 <p>Everything you need to know about ordering Navarah sweets, savouries and whole spices, delivery, storage and bulk orders.</p>
 <div className="faq">{faqs.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
 <div className="cta-row"><Enquire label="Ask us on Instagram"/><Browse label="Browse products" alt/></div></section>
}

function Privacy(){
 return <section className="page"><Crumbs name="Privacy"/><span className="eyebrow">Your information</span><h1>Privacy policy</h1>
 <p>This website is an informational showcase for Navarah Food Products. We do not offer accounts or online checkout, and we do not collect personal information through this site.</p>
 <p>When you contact us or place an order through Instagram, the details you share are handled through Instagram and used only to respond to your enquiry and fulfil your order. This site does not set cookies or use analytics or advertising trackers.</p>
 <p>Our pages link to Instagram. Their privacy practices are governed by Instagram&apos;s own policies. If you have any questions about your information, message us on Instagram and we will be glad to help.</p></section>
}

function Terms(){
 return <section className="page"><Crumbs name="Terms"/><span className="eyebrow">The fine print</span><h1>Terms of use</h1>
 <p>By using this website you agree to these terms. The content here is for general information about Navarah Food Products and its range of Kerala sweets, savouries and whole spices.</p>
 <p>Products, prices, availability and delivery are confirmed with you directly through Instagram before an order is accepted. Product photographs are representative — since our products are made in small batches by hand, appearance may vary slightly.</p>
 <p>The Navarah name, logo and product images belong to Navarah Food Products and may not be reproduced without permission. We may update these terms from time to time, and continued use of the site means you accept the current version.</p>
 <div className="cta-row"><Enquire label="Questions? Message us"/></div></section>
}

function Shop(){
 return <><section className="page shop-head"><Crumbs name="Products"/><span className="eyebrow">The full range</span><h1>Shop Kerala sweets, savouries &amp; whole spices</h1>
 <p>Discover Navarah Food Products from Thodupuzha — traditional Kerala sweets and crunchy savouries made in small batches, plus whole cardamom, black pepper, cloves and cumin for your kitchen.</p>
 <div className="cta-row"><a className="btn alt" href="#snacks">Sweets &amp; savouries</a><a className="btn alt" href="#spices">Whole spices</a></div></section>
 <ProductGroup spices/><ProductGroup/></>
}

function Product({index}){
 const spices=index>=spiceStart
 const peers=spices?[15,16,17,18]:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]
 const related=peers.filter(i=>i!==index).slice(0,3)
 return <section className="product"><Photo index={index} eager/><div><Crumbs name={names[index]}/><span className="eyebrow">{categoryOf(index)}</span><h1>{names[index]}</h1>
 <p>{productInfo[index].description}</p>
 <p className="product-note">Freshly prepared in small batches in Thodupuzha, Kerala. Message us on Instagram to check availability and place your order.</p>
 <div className="cta-row"><Enquire/><a className="btn alt" href={spices?'/shop-all#spices':'/shop-all#snacks'}>More {spices?'whole spices':'sweets & savouries'}</a></div>
 <div className="related"><h3>You may also like</h3>{related.map(i=><a key={products[i]} href={products[i]}>{names[i]}</a>)}</div>
 </div></section>
}

function buildSchema(meta){
 const p=meta.route
 if(!meta.schemaType)return null
 const crumbs={'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:absUrl('/')},{'@type':'ListItem',position:2,name:meta.crumb||meta.heading,item:absUrl(p)}]}
 if(p==='/')return {'@context':'https://schema.org','@graph':[{'@type':'WebSite',name:SITE_NAME,url:absUrl('/'),description:meta.description,inLanguage:'en-IN',publisher:{'@type':'Organization',name:SITE_NAME,logo:absUrl('/navarah-logo.svg'),sameAs:[instagram]}}]}
 if(meta.schemaType==='FAQPage')return {'@context':'https://schema.org','@graph':[{'@type':'FAQPage',name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN',mainEntity:faqs.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))},crumbs]}
 if(meta.schemaType==='CollectionPage')return {'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN',mainEntity:{'@type':'ItemList',numberOfItems:products.length,itemListElement:products.map((url,i)=>({'@type':'ListItem',position:i+1,url:absUrl(url),name:names[i]}))}},crumbs]}
 if(meta.productIndex!=null){const i=meta.productIndex;return {'@context':'https://schema.org','@graph':[{'@type':'ItemPage',name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN',mainEntity:{'@type':'Product',name:names[i],description:productInfo[i].description,image:absUrl(photos[i]),category:categoryOf(i),brand:{'@type':'Brand',name:SITE_NAME}}},crumbs]}}
 return {'@context':'https://schema.org','@graph':[{'@type':meta.schemaType,name:meta.heading,description:meta.description,url:absUrl(p),inLanguage:'en-IN'},crumbs]}
}

function getMeta(route){
 const p=route==='/home-01'?'/':route
 const index=products.indexOf(p)
 if(index>=0){
  const description=clip(`${productInfo[index].description} Order Navarah ${names[index]} from Thodupuzha, Kerala on Instagram.`)
  const meta={route:p,crumb:names[index],heading:`${names[index]} | ${SITE_NAME}`,title:`${names[index]} | ${SITE_NAME}`,description,image:photos[index],productIndex:index,schemaType:'ItemPage'}
  meta.schema=buildSchema(meta)
  return meta
 }
 const pages={
  '/':{title:'Navarah Food Products | Kerala Sweets, Savouries & Spices',description:'Handmade Kerala sweets, crunchy savouries and whole spices from Thodupuzha. Explore Navarah Food Products and order your favourites on Instagram.',image:defaultImage,schemaType:'WebSite'},
  '/shop-all':{crumb:'Products',heading:'Shop Kerala sweets, savouries & whole spices',title:'Shop Kerala Sweets, Savouries & Whole Spices | Navarah',description:'Browse Navarah Food Products\' range of traditional Kerala sweets, savouries and whole spices, including cardamom, pepper, cloves and cumin.',image:'/catalog/collection_01_flatlay_snack_range.webp',schemaType:'CollectionPage'},
  '/about':{crumb:'About',heading:'About Navarah Food Products',title:'About Navarah Food Products | Made in Thodupuzha, Kerala',description:'Meet Navarah Food Products, a small-batch kitchen in Thodupuzha, Kerala, making traditional sweets, savouries and whole spices with care.',image:'/catalog/collection_02_flatlay_golden_snacks.webp',schemaType:'AboutPage'},
  '/contact':{crumb:'Contact',heading:'Contact Navarah Food Products',title:'Contact Navarah Food Products | Order on Instagram',description:'Contact Navarah Food Products in Thodupuzha, Kerala. Place orders, check availability or ask about bulk and festive orders via Instagram DM.',image:'/catalog/collection_03_flatlay_orange_yellow_sev.webp',schemaType:'ContactPage'},
  '/faq':{crumb:'FAQ',heading:'Frequently asked questions',title:'FAQ | Ordering, Delivery & Storage | Navarah Food Products',description:'Answers to common questions about ordering Navarah sweets, savouries and spices: delivery, bulk orders, freshness, storage and allergens.',image:defaultImage,schemaType:'FAQPage'},
  '/privacy':{crumb:'Privacy',heading:'Privacy policy',title:'Privacy Policy | Navarah Food Products',description:'Learn how Navarah Food Products handles information on this website and through Instagram orders and enquiries.',image:defaultImage,schemaType:'WebPage'},
  '/terms':{crumb:'Terms',heading:'Terms of use',title:'Terms of Use | Navarah Food Products',description:'Read the terms of use for the Navarah Food Products website, covering product information, orders, images and intellectual property.',image:defaultImage,schemaType:'WebPage'}
 }
 const page=pages[p]
 if(page){
  const meta={route:p,...page}
  meta.schema=buildSchema(meta)
  return meta
 }
 return {route:p,heading:'Page not found',title:'Page not found | Navarah Food Products',description:'The page you requested could not be found. Browse Navarah Food Products for Kerala sweets, savouries and whole spices.',image:defaultImage,noindex:true,schema:null}
}

function setMetaTag(selector,attrs,create){
 let el=document.head.querySelector(selector)
 if(!el){el=create();document.head.appendChild(el)}
 for(const [key,value] of Object.entries(attrs)){if(value!=null)el.setAttribute(key,value)}
 return el
}

function applySeo(meta){
 document.title=meta.title
 setMetaTag('meta[name="description"]',{name:'description',content:meta.description},()=>document.createElement('meta'))
 setMetaTag('meta[name="robots"]',{name:'robots',content:meta.noindex?'noindex, nofollow':'index, follow, max-image-preview:large'},()=>document.createElement('meta'))
 const origin=siteOrigin()
 const url=origin?origin+meta.route:null
 let canonical=document.head.querySelector('link[rel="canonical"]')
 if(url){if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.appendChild(canonical)}canonical.href=url}
 else if(canonical)canonical.remove()
 const imageUrl=origin?origin+meta.image:meta.image
 const og={'og:type':'website','og:site_name':SITE_NAME,'og:locale':'en_IN','og:title':meta.title,'og:description':meta.description,'og:image':imageUrl,'og:url':url}
 for(const [property,content] of Object.entries(og))setMetaTag(`meta[property="${property}"]`,{property,content},()=>document.createElement('meta'))
 const twitter={'twitter:card':'summary_large_image','twitter:title':meta.title,'twitter:description':meta.description,'twitter:image':imageUrl}
 for(const [name,content] of Object.entries(twitter))setMetaTag(`meta[name="${name}"]`,{name,content},()=>document.createElement('meta'))
 let script=document.head.querySelector('script[data-seo-schema]')
 if(meta.schema){if(!script){script=document.createElement('script');script.type='application/ld+json';script.dataset.seoSchema='';document.head.appendChild(script)}script.textContent=JSON.stringify(meta.schema)}
 else if(script)script.remove()
}

function Page(){
 const index=products.indexOf(path)
 if(index>=0)return <Product index={index}/>
 if(path==='/shop-all')return <Shop/>
 if(path==='/about')return <About/>
 if(path==='/contact')return <Contact/>
 if(path==='/faq')return <FAQ/>
 if(path==='/privacy')return <Privacy/>
 if(path==='/terms')return <Terms/>
 if(path!=='/home-01')return <section className="page"><h1>Page not found</h1><p>We could not find that page, but there is plenty to taste in our collection of Kerala sweets, savouries and whole spices.</p><div className="cta-row"><a className="btn" href="/">Go home</a><Browse/></div></section>
 return <><section className="hero">{[0,12,1,9].map((i,n)=><img key={i} className={'chip c'+n} src={photos[i]} alt="" loading="eager" decoding="async"/>)}<div className="intro"><span>Thodupuzha, Kerala</span><h1>Food Products<strong>Navarah</strong></h1><p className="hero-copy">Traditional Kerala sweets, crunchy savouries and whole spices, handmade in small batches.</p><div className="cta-row"><Browse/><Enquire alt/></div></div></section>
 <section className="red wave"><h2>Sweets &amp; savouries</h2><p className="section-lead">Jaggery sweets, groundnut balls, murukku, sev and colourful sugar treats — all made in small batches in our Thodupuzha kitchen.</p><img className="collection" src="/catalog/collection_01_flatlay_snack_range.webp" alt="Navarah assortment of traditional Kerala sweets and savouries" loading="lazy" decoding="async"/><Browse label="Explore all products"/></section>
 <ProductGroup spices/>
 <section className="highlights"><span className="eyebrow">Why Navarah</span><h2>Made in small batches, the traditional way</h2><p className="section-lead">Navarah Food Products brings together the flavours of a Kerala kitchen — freshly prepared snacks, festive sweets and fragrant whole spices, packed with care in Thodupuzha.</p><div className="info-grid three"><article><h3>Fresh sweets &amp; savouries</h3><p>From jaggery chips and nutty sweets to crisp murukku and sev, our snacks are made in small batches and best enjoyed fresh.</p></article><article><h3>Whole Kerala spices</h3><p>Cardamom, black pepper, cloves and cumin with their natural aroma intact, ready for chai, curries and festive cooking.</p></article><article><h3>Order easily on Instagram</h3><p>Message us at @navarahthodupuzha to check availability, arrange delivery or plan a festive and bulk order.</p></article></div><div className="cta-row"><Browse label="Shop all products"/><a className="btn alt" href="/about">Our story</a></div></section>
 <Lineup/></>
}

function App(){
 const [open,setOpen]=useState(false)
 useEffect(()=>{applySeo(getMeta(path))},[])
 useEffect(()=>{
  const close=event=>{if(event.key==='Escape')setOpen(false)}
  window.addEventListener('keydown',close)
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('seen',entry.isIntersecting)))
  document.querySelectorAll('h2,.page h1,.product h1').forEach(element=>observer.observe(element))
  return ()=>{observer.disconnect();window.removeEventListener('keydown',close)}
 },[])
 return <><header><div><a href="/shop-all">Products</a></div><a href="/" aria-label="Navarah Food Products home"><Brand/></a><div><button aria-expanded={open} onClick={()=>setOpen(true)}>Menu</button></div></header>
 {open&&<div className="shade" onClick={()=>setOpen(false)}><aside onClick={event=>event.stopPropagation()}><button autoFocus onClick={()=>setOpen(false)}>Close</button><Links/></aside></div>}
 <Page/><section className="cta"><h2>Craving a taste of home?</h2><p>Message us on Instagram to order your favourite Kerala sweets, savouries and spices, or explore the full range.</p><div className="cta-row"><Enquire/><Browse alt/></div></section><footer><div className="footer-brand"><Brand/><p>Traditional Kerala sweets, savouries and whole spices, handmade in small batches in Thodupuzha.</p></div><Links extra/></footer></>
}
createRoot(document.getElementById('root')).render(<App/>)
