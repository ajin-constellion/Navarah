import {transformWithOxc} from 'vite'
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {renderToStaticMarkup} from 'react-dom/server'
import React from 'react'

const SITE_URL=(process.env.SITE_URL||'https://navarahfoodproducts.com').replace(/\/+$/,'')
const lastmod=new Date().toISOString().slice(0,10)
const source=readFileSync('main.jsx','utf8').replace("import './style.css'","").split("/*__BOOT__*/")[0]
const {code}=await transformWithOxc(source+'\nexport {App,menu,products,getMeta,sitemapPaths,guidePaths,staticPages}', 'main.jsx',{jsx:{runtime:'classic'}})
const moduleSource='data:text/javascript;base64,'+Buffer.from(code.replaceAll("'react'",JSON.stringify(import.meta.resolve('react'))).replaceAll('"react"',JSON.stringify(import.meta.resolve('react'))).replace(/["']react-dom\/client["']/g,JSON.stringify(import.meta.resolve('react-dom/client')))).toString('base64')

async function load(pathname){
 globalThis.location={pathname,origin:SITE_URL}
 return import(moduleSource+'#'+encodeURIComponent(pathname))
}

const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function stripHead(html){
 return html
  .replace(/<title>[\s\S]*?<\/title>\s*/g,'')
  .replace(/<meta\s+name="description"[^>]*>\s*/g,'')
  .replace(/<meta\s+name="robots"[^>]*>\s*/g,'')
  .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/g,'')
  .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/g,'')
  .replace(/<link\s+rel="canonical"[^>]*>\s*/g,'')
  .replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>\s*/g,'')
}
function headTags(meta){
 const origin=SITE_URL
 const url=origin+(meta.route==='/'?'/':meta.route)
 const image=origin+meta.image
 const robots=meta.noindex?'noindex, nofollow':'index, follow, max-image-preview:large'
 const ogType=meta.schemaType==='Article'?'article':'website'
 const tags=[
  `<title>${esc(meta.title)}</title>`,
  `<meta name="description" content="${esc(meta.description)}">`,
  `<meta name="robots" content="${robots}">`,
  `<link rel="canonical" href="${esc(url)}">`,
  `<meta property="og:type" content="${ogType}">`,
  `<meta property="og:site_name" content="Navarah Food Products">`,
  `<meta property="og:locale" content="en_IN">`,
  `<meta property="og:title" content="${esc(meta.title)}">`,
  `<meta property="og:description" content="${esc(meta.description)}">`,
  `<meta property="og:url" content="${esc(url)}">`,
  `<meta property="og:image" content="${esc(image)}">`,
  `<meta name="twitter:card" content="summary_large_image">`,
  `<meta name="twitter:title" content="${esc(meta.title)}">`,
  `<meta name="twitter:description" content="${esc(meta.description)}">`,
  `<meta name="twitter:image" content="${esc(image)}">`
 ]
 if(meta.schema)tags.push(`<script type="application/ld+json">${JSON.stringify(meta.schema).replaceAll('<','\\u003c')}</script>`)
 return tags.join('\n')
}

const templatePath=resolve('dist/index.html')
if(!existsSync(templatePath))throw new Error('Run vite build before prerender.mjs')
const template=readFileSync(templatePath,'utf8')
const base=stripHead(template)

const {sitemapPaths}=await load('/')
for(const pathname of sitemapPaths){
 const {App,getMeta}=await load(pathname)
 const meta=getMeta(pathname)
 const markup=renderToStaticMarkup(React.createElement(App)).replace(/<link rel="preload"[^>]*\/?>/g,'')
 const html=base
  .replace('</head>',headTags(meta)+'\n</head>')
  .replace('<div id="root"></div>','<div id="root">'+markup+'</div>')
 const out=pathname==='/'?'dist/index.html':'dist'+pathname+'/index.html'
 mkdirSync(dirname(out),{recursive:true})
 writeFileSync(out,html)
}
{
 const {App,getMeta}=await load('/404')
 const meta=getMeta('/404')
 const markup=renderToStaticMarkup(React.createElement(App)).replace(/<link rel="preload"[^>]*\/?>/g,'')
 const html=base
  .replace('</head>',headTags(meta)+'\n</head>')
  .replace('<div id="root"></div>','<div id="root">'+markup+'</div>')
 writeFileSync('dist/404.html',html)
}

const priority=pathname=>{
 if(pathname==='/')return '1.0'
 if(['/shop-all','/kerala-sweets-savouries','/kerala-whole-spices'].includes(pathname))return '0.9'
 if(pathname.startsWith('/guides/'))return '0.8'
 if(pathname.startsWith('/product/'))return '0.8'
 if(pathname==='/guides')return '0.7'
 if(['/about','/contact','/faq'].includes(pathname))return '0.6'
 return '0.2'
}
const urls=sitemapPaths.map(pathname=>` <url>\n  <loc>${SITE_URL+(pathname==='/'?'/':pathname)}</loc>\n  <lastmod>${lastmod}</lastmod>\n  <priority>${priority(pathname)}</priority>\n </url>`).join('\n')
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`Prerendered ${sitemapPaths.length} pages + 404, sitemap.xml and robots.txt for ${SITE_URL}`)
