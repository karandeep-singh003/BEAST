import assert from 'node:assert/strict'
import fs from 'node:fs'
import {flavours, CONTACT} from '../src/catalog.js'
assert.equal(flavours.size,8)
assert.equal(String(CONTACT.whatsapp),'916239635995')
for(const [id,{f}] of flavours){
  assert(fs.statSync('dist/'+f.image).size>10000)
  assert(fs.readFileSync('dist/'+f.image).equals(fs.readFileSync('./'+f.image)))
}
assert(fs.readdirSync('dist/static/models').every(n=>/^(Bar|Plate)_.*[.]bin$/.test(n)))
for(const [name,m] of Object.entries(JSON.parse(fs.readFileSync('src/geometry.json')))){
  const b=fs.readFileSync('dist/static/models/'+name+'.bin')
  assert(new Uint16Array(b.buffer,b.byteOffset+m.vertices*12,m.indices).every(i=>i<m.vertices))
}
console.log('8 photos, barbell meshes and WhatsApp destination passed')
let frame,now=0,scrolled=false
const nodes={}
for(const id of ['#strength','.equipment','.load','.hint','#creatine','#pre','#faq','footer']){
  nodes[id]={querySelector:s=>nodes[s],firstElementChild:{},style:{setProperty(){}},setPointerCapture(){},getBoundingClientRect:()=>({top:0}),focus(){},scrollIntoView(){scrolled=true}}
}
Object.assign(globalThis,{
  window:{addEventListener(){}},document:{querySelector:s=>nodes[s],addEventListener(){}},location:{hash:''},
  matchMedia:()=>({matches:false,addEventListener(){}}),IntersectionObserver:class{observe(){}},
  requestAnimationFrame:f=>(frame=f,1),cancelAnimationFrame(){},performance:{now:()=>now},innerHeight:800
})
const {lift}=await import('../src/lift.js')
lift()
const button=nodes['.load'],target=nodes['#creatine']
assert(!target.hidden && !scrolled)
button.onpointerdown({button:0});frame(now=550);button.onpointerup();frame(now=1050)
assert(!target.hidden && !scrolled)
button.onpointerdown({button:0});frame(now=2550)
assert(!target.hidden && !nodes['#pre'].hidden && !nodes.footer.hidden)
await new Promise(resolve=>setTimeout(resolve,400))
assert(scrolled)
console.log('Lift logic passed for early release, full hold and creatine reveal')
