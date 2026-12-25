import {lift} from './lift.js'
import { products, flavours, rupee, CONTACT } from './catalog.js'

const $ = (s,scope=document)=>scope.querySelector(s)
const all = (s,scope=document)=>[...scope.querySelectorAll(s)]
const icon = path=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
const arrow = icon('M4 12h16m-7-7 7 7-7 7')
const plus = icon('M3 12h18M12 3v18')
const header=$('header')
const status=$('#status')
const sheet=$('#sheet'), content=$('#content')
const active = new Map()
const perServing=p=>'₹'+(p.price/p.servings).toFixed(2)
const storeKey='beast-advanced-bag-v1'
const bag=new Map()
try {
  for (const [id,qty] of JSON.parse(localStorage.getItem(storeKey)||'[]')) {
    if(flavours.has(id)&&Number.isInteger(qty)&&qty>0&&qty<=99) bag.set(id,qty)
  }
} catch {}
function persist(){
  $('#count').textContent=[...bag.values()].reduce((a,b)=>a+b,0)
  try {localStorage.setItem(storeKey,JSON.stringify([...bag]))} catch {}
}
persist()

function setHeader(section){
  const p=active.get(section.id)
  const id=section.id==='strength'?'creatine':section.id
  header.style.setProperty('--ink',p?.ink||(id==='creatine'?'#092550':'#1c1815'))
  header.style.setProperty('--paper',p?.paper||(id==='creatine'?'#c8e3f5':'#faf6ee'))
  $('meta[name="theme-color"]').content=header.style.getPropertyValue('--paper')
  for(const a of all('nav a')) {
    if(a.hash==='#'+id)a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  }
}

function mount(p){
  const section=$('#'+p.id)
  const list=p.flavours
  section.setAttribute('aria-label',p.full)
  section.innerHTML=`<div class="art"></div>
    <div class="headline">
      <p class="kicker">${p.number} &nbsp; / &nbsp; ${p.full}</p>
      <h2></h2>
      <div class="info">
        <button class="under nutrition" aria-haspopup="dialog">View nutrition ${icon('M5 19 19 5M5 5h14v14')}</button>
      </div>
    </div>
    <div class="buy">
      <div class="meta">${p.net}<span>/</span>${p.servings} servings</div>
      <div class="price">${rupee(p.price)}</div>
      <button class="add primary">Add to bag ${plus}</button>
    </div>
    <div class="switcher">
      <div class="flavours" role="group" aria-label="${p.name} flavours">
        ${list.map(f=>`<button style="--dot:${f.dot}"><i></i><span>${f.name}</span></button>`).join('')}
      </div>
      <div class="arrows">
        <button class="prev round" aria-label="Previous ${p.name} flavour">${arrow}</button>
        <button class="next round" aria-label="Next ${p.name} flavour">${arrow}</button>
      </div>
    </div>`
  const art=$('.art',section),title=$('h2',section),choices=all('.flavours button',section)
  let current=-1, token=0
  function choose(index){
    index=(index+list.length)%list.length
    if(current===index)return
    const first=current<0
    const request=++token
    current=index
    const f=list[index]
    const img=new Image()
    img.alt=`BEAST ${f.name} ${p.full}${f.id==='pure'?'':' on a matching studio set'}`
    img.fetchPriority = first&&p.id==='whey'?'high':'auto'
    img.loading=first&&p.id!=='whey'?'lazy':'eager'
    img.src=f.image
    function display(){
      if(request!==token)return
      active.set(p.id,f)
      section.style.setProperty('--paper',f.paper)
      section.style.setProperty('--ink',f.ink)
      title.setAttribute('aria-label',f.name)
      title.innerHTML=f.name.split(' ').map((word,n)=>`<svg aria-hidden="true" style="--w:${f.widths[n]}cqw" viewBox="0 0 310 100" preserveAspectRatio="none"><text x="0" y="99" textLength="304" lengthAdjust="spacingAndGlyphs">${word.toUpperCase()}</text></svg>`).join('')
      $('.add',section).setAttribute('aria-label',`Add ${f.name} ${p.name} to bag`)
      choices.forEach((el,i)=>el.setAttribute('aria-pressed',String(index===i)))
      if(!first){
        setHeader(section)
        status.textContent=`${f.name} ${p.full} selected`
      }
      art.replaceChildren(img)
    }
    if(first)display()
    else img.decode().then(display).catch(()=>{if(request===token){current=list.indexOf(active.get(p.id));status.textContent='Photo unavailable. Please try again.'}})
  }
  choose(0)
  choices.forEach((btn,i)=>btn.onclick=()=>choose(i))
  $('.next',section).onclick=()=>choose(current+1)
  $('.prev',section).onclick=()=>choose(current-1)
  section.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    choose(current+(e.key==='ArrowLeft'?-1:1))
    if(choices.includes(e.target))choices[(choices.indexOf(e.target)+(e.key==="ArrowLeft"?-1:1)+list.length)%list.length].focus({preventScroll:true})
  })
  $('.nutrition',section).onclick=()=>nutrition(p,active.get(p.id))
  $('.add',section).onclick=()=>add(active.get(p.id).id)
}
products.forEach(mount)
lift()
const compare = document.createElement('details')
compare.innerHTML='<summary>What does each tub cost per serving?</summary>'+
  '<p>Based on the sample prices and serving counts shown here.</p>'+
  '<table class="range"><thead><tr><th>Product</th><th>Pack</th><th>Servings</th><th>Per serving</th></tr></thead><tbody>'+
  products.map(p=>'<tr><td><a href="#'+p.id+'">'+p.name+'</a></td><td>'+p.net+'</td><td>'+p.servings+'</td><td>'+perServing(p)+'</td></tr>').join('')+'</tbody></table>'
$('.answers details:nth-child(3)').after(compare)

function show(html){
  content.innerHTML=html
  if(!sheet.open)sheet.showModal()
  else $('.close',sheet).focus({preventScroll:true})
  sheet.scrollTop=0
}
$('.close').onclick=()=>sheet.close()
sheet.onclose=()=>{content.replaceChildren()}
sheet.onclick=e=>{if(e.target===sheet&&e.clientX<sheet.getBoundingClientRect().left)sheet.close()}
function nutrition(p,f){
  show(`<p class="kicker">${p.full}</p><h2 id="panel-title">${f.name}</h2>
    <p class="notice">Sample nutrition per ${p.scoop} serving. Check the current pack for confirmed values, ingredients and allergens.</p>
    <dl>${p.facts.map(([name,value])=>`<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
    <p class="pack">${p.net} · ${p.servings} servings · ${perServing(p)} per serving</p>
    <button class="primary">Add to bag &nbsp; ${rupee(p.price)} ${plus}</button>`)
  $('button',content).onclick=()=>add(f.id)
}
function add(id){
  bag.set(id,Math.min(99,(bag.get(id)||0)+1))
  persist()
  showBag()
}
$('.bag').onclick=()=>showBag()
function showBag(){
  let total=0
  const order=[]
  const rows=[...bag].map(([id,n])=>{
    const {p,f}=flavours.get(id)
    order.push(`${n} × ${p.full} — ${f.name}, ${p.net} (${rupee(p.price)} each)`)
    total+=p.price*n
    return `<article><img alt="" src="${f.image}"><div>
      <small>${p.name} &nbsp; / &nbsp; ${p.net}</small>
      <select aria-label="Change ${p.name} flavour from ${f.name}" data-change="${id}">
      ${p.flavours.map(option=>'<option value="'+option.id+'" '+(option.id===id?'selected':'')+((bag.get(option.id)||0)+n>99&&option.id!==id?' disabled':'')+'>'+option.name+'</option>').join('')}</select>
      <div class="qty"><button data-id="${id}" data-step="-1" aria-label="Decrease ${f.name}">−</button>${n}<button data-id="${id}" data-step="1" aria-label="Increase ${f.name}" ${n===99?'disabled':''}>+</button></div></div>
      <div class="row-end"><div><b>${rupee(p.price*n)}</b>${n>1?'<div class="unit">'+rupee(p.price)+' each</div>':''}</div><button data-id="${id}" data-step="0" aria-label="Remove ${f.name}">Remove</button></div></article>`
  }).join('')
  const message=['Hi BEAST, could you confirm availability for these items?',...order,'Estimated subtotal '+rupee(total),'Please confirm the final price including delivery.'].join('\n')
  show(`<p class="kicker">BEAST</p><h2 id="panel-title">Your bag (${$('#count').textContent})</h2>${rows}
    ${rows?`<div class="subtotal">Subtotal <b>${rupee(total)}</b></div>
    <p class="notice">Sample prices. Review your request in WhatsApp and confirm availability, delivery and payment with BEAST.</p>
    <a class="primary" target="_blank" rel="noopener noreferrer" href="https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}">Review in WhatsApp ${arrow}</a>`:
    '<p class="notice">Your bag is empty. Pick a flavour to get started.</p>'}
    <button class="continue under">Continue shopping</button>`)
  $('.continue',content).onclick=()=>sheet.close()
  for(const choice of all('[data-change]',content))choice.onchange=()=>{
    const from=choice.dataset.change,to=choice.value
    if(from===to)return
    const n=(bag.get(to)||0)+bag.get(from)
    if(n>99){choice.value=from;return}
    bag.delete(from)
    bag.set(to,n)
    persist()
    showBag()
    $('[data-change="'+to+'"]',content)?.focus()
  }
  for(const button of all('[data-step]',content))button.onclick=()=>{
    const {id,step}=button.dataset
    const qty=bag.get(id)+Number(step)
    if(qty&&step!=='0')bag.set(id,qty)
    else bag.delete(id)
    const y=sheet.scrollTop
    persist()
    showBag()
    sheet.scrollTop=y
    const next=$(`[data-id="${id}"][data-step="${step}"]:enabled`,content)||$('[data-step]',content)||$('.continue',content)
    next.focus({preventScroll:true})
  }
}
const panels=all('main > section')
let last,frame
function sync(){
  frame=undefined
  const near=panels.filter(el=>!el.hidden).map(el=>({el,y:el.getBoundingClientRect().top})).sort((a,b)=>Math.abs(a.y)-Math.abs(b.y))[0]
  if(!near)return
  if(near.el!==last){setHeader(near.el);last=near.el}
  header.classList.toggle('backed',Math.abs(near.y)>12||last.id==='faq')
}
function requestSync(){frame??=requestAnimationFrame(sync)}
window.addEventListener('scroll',requestSync,{passive:true})
window.addEventListener('resize',requestSync)
sync()
