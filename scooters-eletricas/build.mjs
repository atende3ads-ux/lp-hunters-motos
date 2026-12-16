import {readFileSync,writeFileSync} from 'node:fs'
import {page} from './layout-v2.mjs'
const raw=readFileSync(new URL('../copy/scooters-eletricas.txt',import.meta.url),'utf8').trim()
const [intro,...blocks]=raw.split('\n\n')
const models=blocks.map(block=>{
  const [offer,...specs]=block.split('\n')
  const [name,price]=offer.split(' - ')
  return {name,price,specs,id:name.toLowerCase()}
})
const html=page(...intro.split('\n'),models)
const visible=html.replace(/<[^>]+>/g,'').replace(/\s+/g,' ')
for(const line of raw.split('\n')) if(!visible.includes(line)) throw Error(line)
writeFileSync(new URL('index.html',import.meta.url),html)
