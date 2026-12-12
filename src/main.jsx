import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import * as THREE from 'three'
import './style.css'

const STEPS = [
  { id:'power', en:'Cut the power', zh:'断电', hintEn:'Click the red power switch on the wall.', hintZh:'点击墙上的红色电源开关。', color:0xe5484d, pos:[-3.4,1.7,-2.9] },
  { id:'ground', en:'Check grounding', zh:'检查接地', hintEn:'Click the green grounding wire by the rack.', hintZh:'点击机柜旁的绿色接地线。', color:0x30a46c, pos:[-1.6,0.5,-2.7] },
  { id:'cables', en:'Inspect cables', zh:'巡检线缆', hintEn:'Click the cable bundle behind the desk.', hintZh:'点击桌后的线缆束。', color:0xf5d90a, pos:[0.2,1.0,-2.8] },
  { id:'fire', en:'Locate fire extinguisher', zh:'确认灭火器', hintEn:'Click the fire extinguisher in the corner.', hintZh:'点击角落的灭火器。', color:0xff6b35, pos:[3.5,0.8,-2.6] },
  { id:'headset', en:'Wear the headset safely', zh:'安全佩戴头显', hintEn:'Click the VR headset on the stand.', hintZh:'点击支架上的 VR 头显。', color:0x8e4ec6, pos:[2.2,1.4,-1.2] },
  { id:'boundary', en:'Clear the play boundary', zh:'清理活动区', hintEn:'Click the boundary mat in the centre.', hintZh:'点击中央的活动区地垫。', color:0x0091ff, pos:[0,0.06,0.4] },
  { id:'vent', en:'Check ventilation', zh:'检查通风', hintEn:'Click the vent fan on the right wall.', hintZh:'点击右墙的通风扇。', color:0x12a594, pos:[3.9,2.3,0.6] },
  { id:'reset', en:'Reset the room', zh:'复位房间', hintEn:'Click the blue reset panel to finish.', hintZh:'点击蓝色复位面板完成巡检。', color:0x3e63dd, pos:[-3.9,1.5,0.8] },
]
const T = {
  en:{ title:'SkillSpace VR', sub:'Browser 3D training room — no headset, no lab booking.', step:'Step', of:'of', mistakes:'Mistakes', time:'Time', reset:'Restart', done:'Inspection complete!', score:'Score', share:'Copy share link', copied:'Link copied!', drag:'Drag to look around · Click the glowing checkpoint', wrong:'Not yet — follow the order. Try the glowing checkpoint.', shared:'Shared result', lang:'中文' },
  zh:{ title:'SkillSpace VR', sub:'浏览器 3D 实训间——无头显，不用抢实验室。', step:'第', of:'/', mistakes:'失误', time:'用时', reset:'重新开始', done:'巡检完成！', score:'成绩', share:'复制分享链接', copied:'链接已复制！', drag:'拖动环视 · 点击发光的检查点', wrong:'顺序不对——请点击发光的检查点。', shared:'分享的成绩', lang:'EN' },
}

function App(){
  const mountRef = useRef(null)
  const stateRef = useRef({ step:0, mistakes:0, done:false })
  const [lang,setLang]=useState('en')
  const [step,setStep]=useState(0)
  const [mistakes,setMistakes]=useState(0)
  const [msg,setMsg]=useState('')
  const [seconds,setSeconds]=useState(0)
  const [copied,setCopied]=useState(false)
  const done = step>=STEPS.length
  const t=T[lang]
  const shared = new URLSearchParams(location.search).get('r')

  useEffect(()=>{ stateRef.current={step,mistakes,done} },[step,mistakes,done])
  useEffect(()=>{ if(done) return; const i=setInterval(()=>setSeconds(s=>s+1),1000); return ()=>clearInterval(i) },[done])

  useEffect(()=>{
    const mount=mountRef.current
    const scene=new THREE.Scene(); scene.background=new THREE.Color(0x10131a); scene.fog=new THREE.Fog(0x10131a,9,20)
    const camera=new THREE.PerspectiveCamera(58,mount.clientWidth/mount.clientHeight,0.1,100)
    let yaw=0,pitch=-0.08; camera.position.set(0,1.8,4.6)
    const renderer=new THREE.WebGLRenderer({antialias:true})
    renderer.setSize(mount.clientWidth,mount.clientHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,2))
    mount.appendChild(renderer.domElement)
    scene.add(new THREE.AmbientLight(0xffffff,0.75))
    const sun=new THREE.DirectionalLight(0xffffff,1.6); sun.position.set(3,6,4); scene.add(sun)
    const mat=(c,r=0.7)=>new THREE.MeshStandardMaterial({color:c,roughness:r})
    const box=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);scene.add(m);return m}
    // room
    box(9,0.1,8,0x232936,0,-0.05,0)
    box(9,3.6,0.15,0x2b3245,0,1.8,-3.2)
    box(0.15,3.6,8,0x252c3d,-4.4,1.8,0)
    box(0.15,3.6,8,0x252c3d,4.4,1.8,0)
    // furniture: rack, desk, stand
    box(1.4,2.4,0.7,0x39415a,-1.6,1.2,-2.7)
    for(let i=0;i<5;i++) box(1.2,0.08,0.05,0x53c1de,-1.6,0.5+i*0.42,-2.33)
    box(2.4,0.1,0.9,0x6b4f35,0.2,0.95,-2.6); box(0.1,0.95,0.8,0x4a3826,-0.9,0.47,-2.6); box(0.1,0.95,0.8,0x4a3826,1.3,0.47,-2.6)
    box(0.12,1.3,0.12,0x888fa3,2.2,0.65,-1.2)
    // checkpoints
    const meshes=STEPS.map((s,i)=>{
      let geo
      if(s.id==='boundary') geo=new THREE.CylinderGeometry(1.15,1.15,0.08,40)
      else if(s.id==='fire') geo=new THREE.CylinderGeometry(0.22,0.22,0.85,24)
      else if(s.id==='headset') geo=new THREE.TorusGeometry(0.32,0.14,16,32)
      else if(s.id==='vent') geo=new THREE.TorusGeometry(0.42,0.1,14,36)
      else geo=new THREE.BoxGeometry(0.55,0.55,0.55)
      const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:s.color,roughness:0.35,emissive:s.color,emissiveIntensity:0.15}))
      m.position.set(...s.pos); m.userData.index=i; scene.add(m); return m
    })
    const ring=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.045,12,48),new THREE.MeshBasicMaterial({color:0xffffff}))
    scene.add(ring)
    // interaction: drag look + click select (click = small movement)
    let dragging=false,lastX=0,lastY=0,moved=0
    const el=renderer.domElement
    const down=e=>{dragging=true;moved=0;lastX=e.clientX;lastY=e.clientY}
    const move=e=>{ if(!dragging)return; const dx=e.clientX-lastX,dy=e.clientY-lastY; moved+=Math.abs(dx)+Math.abs(dy); yaw-=dx*0.004; pitch=Math.max(-0.6,Math.min(0.5,pitch-dy*0.003)); lastX=e.clientX;lastY=e.clientY }
    const up=e=>{
      dragging=false; if(moved>6) return
      const r=el.getBoundingClientRect()
      const pointer=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1)
      const ray=new THREE.Raycaster(); ray.setFromCamera(pointer,camera)
      const hit=ray.intersectObjects(meshes)[0]; if(!hit) return
      const idx=hit.object.userData.index, cur=stateRef.current
      if(cur.done) return
      if(idx===cur.step){ setMsg(''); setStep(cur.step+1) }
      else { setMistakes(m=>m+1); setMsg('wrong') }
    }
    el.addEventListener('pointerdown',down); addEventListener('pointermove',move); addEventListener('pointerup',up)
    const resize=()=>{camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight)}
    addEventListener('resize',resize)
    let raf; const clock=new THREE.Clock()
    const tick=()=>{
      raf=requestAnimationFrame(tick); const time=clock.getElapsedTime()
      camera.lookAt(Math.sin(yaw)*6,1.8+Math.sin(pitch)*4,4.6-Math.cos(yaw)*6)
      const cur=stateRef.current.step
      meshes.forEach((m,i)=>{
        m.rotation.y+=0.01
        m.material.emissiveIntensity = i<cur?0.55 : i===cur?0.65+Math.sin(time*5)*0.35 : 0.12
        const s=i===cur?1+Math.sin(time*5)*0.09:1; m.scale.set(s,s,s)
      })
      if(cur<STEPS.length){ ring.visible=true; ring.position.copy(meshes[cur].position); ring.lookAt(camera.position); const s=1+Math.sin(time*5)*0.12; ring.scale.set(s,s,s) }
      else ring.visible=false
      renderer.render(scene,camera)
    }; tick()
    return ()=>{cancelAnimationFrame(raf); el.removeEventListener('pointerdown',down); removeEventListener('pointermove',move); removeEventListener('pointerup',up); removeEventListener('resize',resize); renderer.dispose(); mount.removeChild(el)}
  },[])

  const score=Math.max(0,100-mistakes*8)
  const restart=()=>{setStep(0);setMistakes(0);setSeconds(0);setMsg('');setCopied(false)}
  const share=async()=>{
    const url=`${location.origin}${location.pathname}?r=${score}-${seconds}-${mistakes}`
    try{ await navigator.clipboard.writeText(url) }catch{ prompt('Copy:',url) }
    setCopied(true)
  }
  return <div className="app">
    <header>
      <div><h1>{t.title}</h1><p>{t.sub}</p></div>
      <button className="ghost" onClick={()=>setLang(lang==='en'?'zh':'en')}>{t.lang}</button>
    </header>
    {shared && <div className="banner">{t.shared}: {shared.split('-')[0]}/100 · {shared.split('-')[1]}s · {t.mistakes} {shared.split('-')[2]}</div>}
    <main>
      <section className="stage"><div ref={mountRef} className="canvas"/><div className="drag">{t.drag}</div></section>
      <aside>
        <div className="stats"><span>{t.step} {Math.min(step+1,STEPS.length)} {t.of} {STEPS.length}</span><span>{t.mistakes}: {mistakes}</span><span>{t.time}: {seconds}s</span></div>
        <div className="bar"><div style={{width:`${step/STEPS.length*100}%`}}/></div>
        <ol>{STEPS.map((s,i)=><li key={s.id} className={i<step?'done':i===step?'current':''}>{i<step?'✓ ':''}{lang==='en'?s.en:s.zh}</li>)}</ol>
        {!done && <p className="hint">{lang==='en'?STEPS[step].hintEn:STEPS[step].hintZh}</p>}
        {msg==='wrong' && <p className="warn">{t.wrong}</p>}
        {done && <div className="result"><h2>{t.done}</h2><p>{t.score}: <b>{score}/100</b> · {seconds}s · {t.mistakes} {mistakes}</p>
          <button onClick={share}>{copied?t.copied:t.share}</button></div>}
        <button className="ghost" onClick={restart}>{t.reset}</button>
      </aside>
    </main>
    <footer>Social Good · AWS Amplify Your Ideas · React + Vite + Three.js · Runs at $0 on Amplify Basic</footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>)
