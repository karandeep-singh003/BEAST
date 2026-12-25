import {studioEnv} from './studio.js'
import * as T from 'three'
import meshes from './geometry.json'

async function geometry(name){
  const {vertices,indices}=meshes[name]
  const r=await fetch('./static/models/'+name+'.bin')
  if(!r.ok)throw Error('Missing '+name)
  const data=await r.arrayBuffer()
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(data,0,vertices*3),3))
  g.setIndex(new T.BufferAttribute(new Uint16Array(data,vertices*12,indices),1))
  g.computeVertexNormals()
  g.computeBoundingBox()
  return g
}
export function studio(){
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.toneMapping=T.NeutralToneMapping
  renderer.toneMappingExposure=1
  const scene=new T.Scene()
  scene.environment=studioEnv(renderer)
  scene.environmentIntensity=.63
  const key=new T.DirectionalLight(0xfff3e8,1.6)
  key.position.set(-4,5,5)
  scene.add(key,new T.HemisphereLight(0xffffff,0xe9e5e0,.55))
  const camera=new T.PerspectiveCamera(24,1,.01,100)
  function resize(node){
    const width=Math.max(1,node.clientWidth),height=Math.max(1,node.clientHeight)
    renderer.setSize(width,height,false)
    camera.aspect=width/height
    camera.updateProjectionMatrix()
  }
  function render(){renderer.render(scene,camera)}
  return {scene,camera,canvas:renderer.domElement,resize,render}
}
export async function gym(node){
  const items=Object.keys(meshes).filter(n=>/^(Plate|Bar)_/.test(n))
  const parts=await Promise.all(items.map(geometry))
  const view=studio(),{camera,scene,canvas}=view
  const steel=new T.MeshStandardMaterial({metalness:1,color:'#cbd2df',roughness:.25})
  const cap=new T.MeshStandardMaterial({color:'#091d41',roughness:.38})
  const rim=new T.MeshStandardMaterial({color:'#a7cbe6',metalness:.45,roughness:.32})
  const mat=new T.MeshStandardMaterial({color:'#1d242d',roughness:.62})
  const relief=new T.MeshStandardMaterial({color:'#e7f0f6',roughness:.55})
  const rubber=new T.Group(),bar=new T.Group(),right=new T.Group()
  const texture=document.createElement('canvas')
  texture.width=texture.height=64
  const ctx=texture.getContext('2d')
  ctx.fillStyle='#808080';ctx.fillRect(0,0,64,64)
  ctx.lineWidth=6;ctx.strokeStyle='#fafafa'
  for(const i of [-1,0,1]){
    ctx.moveTo(i*64,0);ctx.lineTo((i+1)*64,64)
    ctx.moveTo(i*64,64);ctx.lineTo((i+1)*64,0)
  }
  ctx.stroke()
  const bump=new T.CanvasTexture(texture)
  bump.wrapS=bump.wrapT=T.RepeatWrapping
  const grip=steel.clone()
  grip.roughness=.41;grip.bumpMap=bump;grip.bumpScale=.00045
  items.forEach((name,n)=>{
    const geom=parts[n]
    const m=name==='Plate_Rubber'?mat:name==='Plate_BEAST_Relief'?relief:name==='Plate_Index_Stripe'?rim:name==='Bar_EndCap_R'?cap:name==='Bar_Knurl_R'||name==='Bar_Shaft'?grip:steel
    if(m===grip){
      const xyz=geom.attributes.position,uv=[]
      for(let i=0;i<xyz.count;i++){
        uv.push(xyz.getX(i)*520,Math.atan2(xyz.getY(i),xyz.getZ(i))*7)
      }
      geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    }
    m.side=T.DoubleSide
    const piece=new T.Mesh(geom,m)
    if(name.startsWith('Plate'))rubber.add(piece)
    else if(name==='Bar_Shaft')bar.add(piece)
    else right.add(piece)
  })
  const left=right.clone(),opposite=rubber.clone()
  left.rotation.y=opposite.rotation.y=Math.PI
  bar.add(right,left,rubber,opposite)
  scene.add(bar)
  const spot=new T.DirectionalLight(0xffffff,2.4)
  spot.position.set(.7,1,-1.5)
  scene.add(spot)
  const shade=[-1,1].map(()=>{
    const el=document.createElement('i')
    el.className='contact'
    node.append(el)
    return el
  })
  node.append(canvas)
  function smooth(t){t=T.MathUtils.clamp(t,0,1);return t*t*(3-2*t)}
  let v=0
  function paint(t){
    v=t
    const slide=smooth(t/.34),pull=smooth((t-.22)/.76),rise=smooth((t-.43)/.52)
    const seat=.7125+.09*(1-slide)+.001*Math.max(0,1-Math.abs(t-.38)*25)
    rubber.position.x=seat;opposite.position.x=-seat
    bar.position.y=.225+.16*rise+.007*Math.sin(Math.PI*rise)
    const tight=matchMedia("(max-width:800px),(max-aspect-ratio:6/5)").matches
    const target=new T.Vector3((tight?.69:.40)*(1-pull),.238+rise*.095,0)
    const dist=T.MathUtils.lerp(tight?1.82:Math.max(1.93,1.91/camera.aspect),Math.max(2.65,5.97/camera.aspect),pull)
    const a=T.MathUtils.lerp(1.095,.32,pull)
    camera.position.set(target.x+dist*Math.sin(a),.415+pull*.25,dist*Math.cos(a))
    camera.lookAt(target)
    view.render()
    shade.forEach((el,n)=>{
      const point=new T.Vector3(n?seat:-seat,0,0).project(camera)
      el.style.left=(point.x+1)*50+'%'
      el.style.top=(1-point.y)*50+'%'
      el.style.opacity=.36-rise*.28
      el.style.width=(tight?43:23)*(1-pull*.56)+'%'
    })
  }
  function fit(){view.resize(node);paint(v)}
  fit()
  node.classList.add('ready')
  new ResizeObserver(fit).observe(node)
  return paint
}

