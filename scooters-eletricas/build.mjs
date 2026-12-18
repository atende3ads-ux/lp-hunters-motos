import {readFileSync,writeFileSync} from 'node:fs'
import {page} from './layout-v2.mjs'
const raw=readFileSync(new URL('conteudo.txt',import.meta.url),'utf8').replaceAll('\r', '').trim()
const [intro,...blocks]=raw.split('\n\n')
const models=blocks.map(block=>{
  const [offer,...specs]=block.split('\n')
  const [name,price]=offer.split(' - ')
  return {name,price,specs,id:name.toLowerCase()}
})
// Reutiliza os blocos com os mesmos bytes autorizados pela CSP da raiz.
const root = readFileSync(new URL('../index.html', import.meta.url), 'utf8').replaceAll('\r', '')
const gtm = root.match(/<script [^>]*data-google-tracking="GTM-PKMM67CF">.*?<\/script>/s)[0]
const clarity = root.match(/<script [^>]*data-clarity-project="ytlwefl3i7">.*?<\/script>/s)[0]
const noscript = root.match(/<noscript><iframe [^>]*GTM-PKMM67CF.*?<\/noscript>/s)[0]
const graph = JSON.parse(root.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
const site = graph.find(item => item['@type'] === 'WebSite')
const store = graph.find(item => item['@type'].includes('LocalBusiness'))
const html=page(...intro.split('\n'),models,{gtm, clarity, noscript, site, store, production: process.argv.includes('--production')})
const visible=html.replace(/<[^>]+>/g,'').replace(/\s+/g,' ')
for(const line of raw.split('\n')) if(!visible.includes(line)) throw Error(line)
writeFileSync(new URL('index.html',import.meta.url),html)
