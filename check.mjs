import {transformWithOxc} from 'vite'
import {readFileSync,existsSync} from 'node:fs'
import {renderToStaticMarkup} from 'react-dom/server'
import React from 'react'
import assert from 'node:assert/strict'
const source=readFileSync('main.jsx','utf8').replace("import './style.css'","").split("/*__BOOT__*/")[0]
const {code}=await transformWithOxc(source+'\nexport {App,menu,products,getMeta,sitemapPaths,guidePaths,staticPages}', 'main.jsx',{jsx:{runtime:'classic'}})
globalThis.localStorage={}
async function load(pathname){
 globalThis.location={pathname}
 return import('data:text/javascript;base64,'+Buffer.from(code.replaceAll("'react'",JSON.stringify(import.meta.resolve('react'))).replaceAll('"react"',JSON.stringify(import.meta.resolve('react'))).replace(/["']react-dom\/client["']/g,JSON.stringify(import.meta.resolve('react-dom/client')))).toString('base64')+'#'+pathname)
}
const {menu,products,getMeta,sitemapPaths,guidePaths}=await load('/')
const paths=new Set([...sitemapPaths,'/home-01','/404'])
const known=new Set([...sitemapPaths,'/home-01'])
const titles=new Set(),descriptions=new Set()
for (const path of paths){
 const {App}=await load(path)
 const html=renderToStaticMarkup(React.createElement(App))
 assert(html.includes('<section'),'missing section on '+path)
 assert(html.includes('<h1'),'missing h1 on '+path)
 if(path!='/404')assert(!html.includes('Page not found'))
 assert(!html.includes('&amp;amp;'),'double-escaped entity on '+path)
 for(const [,url] of html.matchAll(/src="(\/[^"]+)"/g))assert(existsSync('public'+url),url)
 for(const [,url] of html.matchAll(/href="(\/[^"#]*)"/g)){
  if(url==='/'||url==='/home-01')continue
  assert(known.has(url)||existsSync('public'+url),'broken internal link on '+path+': '+url)
 }
 assert(!html.includes('—'),'em dash found on '+path)
 const meta=getMeta(path)
 assert(meta.title&&meta.title.length<=70,'title length on '+path+' ('+meta.title.length+')')
 assert(meta.description&&meta.description.length>=70&&meta.description.length<=170,'description length on '+path+' ('+meta.description.length+')')
 if(path!='/404'){
  if(path!='/home-01'){
   assert(!titles.has(meta.title),'duplicate title: '+meta.title)
   assert(!descriptions.has(meta.description),'duplicate description on '+path)
   titles.add(meta.title);descriptions.add(meta.description)
  }
  assert(meta.schema,'missing schema on '+path)
  JSON.stringify(meta.schema)
 }
}
for(const path of sitemapPaths)assert(getMeta(path).title&&getMeta(path).schema,'sitemap path missing SEO data: '+path)
console.log(paths.size,'routes rendered with unique metadata')
