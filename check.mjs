import {transformWithOxc} from 'vite'
import {readFileSync,existsSync} from 'node:fs'
import {renderToStaticMarkup} from 'react-dom/server'
import React from 'react'
import assert from 'node:assert/strict'
const source=readFileSync('main.jsx','utf8').replace("import './style.css'","").split("createRoot(document")[0]
const {code}=await transformWithOxc(source+'\nexport {App,menu,products,getMeta}', 'main.jsx',{jsx:{runtime:'classic'}})
globalThis.localStorage={}
async function load(pathname){
 globalThis.location={pathname}
 return import('data:text/javascript;base64,'+Buffer.from(code.replaceAll("'react'",JSON.stringify(import.meta.resolve('react'))).replaceAll('"react"',JSON.stringify(import.meta.resolve('react'))).replace(/["']react-dom\/client["']/g,JSON.stringify(import.meta.resolve('react-dom/client')))).toString('base64')+'#'+pathname)
}
const {menu,products,getMeta}=await load('/')
const paths=new Set([...Object.values(menu).filter(url=>url.startsWith('/')),'/home-01','/shop-all','/about','/contact','/faq','/privacy','/terms',...products,'/404'])
const titles=new Set(),descriptions=new Set()
for (const path of paths){
 const {App}=await load(path)
 const html=renderToStaticMarkup(React.createElement(App))
 assert(html.includes('<section'))
 assert(html.includes('<h1'),'missing h1 on '+path)
 if(path!='/404')assert(!html.includes('Page not found'))
 for(const [,url] of html.matchAll(/src="(\/[^"]+)"/g))assert(existsSync('public'+url),url)
 const meta=getMeta(path)
 assert(meta.title&&meta.title.length<=70,'title length on '+path)
 assert(meta.description&&meta.description.length>=70&&meta.description.length<=170,'description length on '+path)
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
console.log(paths.size,'routes rendered with unique metadata')
