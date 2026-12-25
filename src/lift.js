const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>{const t=clamp(x);return t*t*(3-2*t)}
export function lift(){
  const section=document.querySelector('#strength')
  const well=section.querySelector('.equipment')
  const hold=section.querySelector('.load')
  const hint=section.querySelector('.hint')
  const target=document.querySelector('#creatine')
  let renderer,start,frame,progress=0,finished=false,pressed=false,auto=false
  new IntersectionObserver(([entry],observer)=>{
    if(!entry.isIntersecting)return
    observer.disconnect()
    import('./scene.js').then(m=>m.gym(well)).then(paint=>{
      renderer=paint;renderer(progress)
    }).catch(()=>well.classList.add('fallback'))
  },{rootMargin:'600px'}).observe(section)
  function paint(n){
    progress=n
    section.style.setProperty('--progress',n)
    renderer?.(reduce.matches?Math.round(n):n)
  }
  function finish(){
    if(finished)return
    finished=true
    pressed=false
    paint(1)
    hold.firstElementChild.textContent='View creatine'
    hint.textContent='Rep complete'
    setTimeout(()=>{
      if(Math.abs(section.getBoundingClientRect().top)>innerHeight*.66||document.querySelector('dialog[open]'))return
      target.tabIndex=-1
      target.focus({preventScroll:true})
      target.scrollIntoView()
    },reduce.matches?0:370)
  }
  function tick(t){
    if(!pressed)return
    const v=clamp((t-start)/1450)
    paint(v)
    hint.textContent=v<.36?'Loading plates…':v<.93?'Keep lifting…':'At the top'
    if(v>=1)finish()
    else frame=requestAnimationFrame(tick)
  }
  function begin(tap){
    if(pressed||finished)return
    cancelAnimationFrame(frame)
    pressed=true;auto=tap
    start=performance.now()-1450*progress
    frame=requestAnimationFrame(tick)
  }
  function stop(){
    if(finished||!pressed||auto)return
    if(performance.now()-start>=1450){finish();return}
    pressed=false
    hint.textContent='Hold until the bar rises'
    cancelAnimationFrame(frame)
    const v=progress,t0=performance.now()
    const lower=t=>{
      paint(v*(1-smooth((t-t0)/380)))
      if(progress>0)frame=requestAnimationFrame(lower)
    }
    frame=requestAnimationFrame(lower)
  }
  hold.onpointerdown=e=>{
    if(e.button!==0||finished)return
    hold.setPointerCapture(e.pointerId)
    begin(false)
  }
  hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=stop
  hold.oncontextmenu=e=>e.preventDefault()
  window.addEventListener('blur',stop)
  hold.onclick=e=>{
    if(finished){target.scrollIntoView();return}
    if(!e.detail){if(reduce.matches)finish();else begin(true)}
  }
}

