import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import * as THREE from 'three'

function Dunes() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(180, 110, 180, 120)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i)
      p.setZ(i, Math.sin(x * .035 + Math.sin(y * .018) * 2.2) * 2.8 + Math.sin(x * .012 - y * .026) * 4.8 + Math.cos(y * .055 + x * .009) * 1.1)
    }
    g.computeVertexNormals()
    return g
  }, [])
  return <mesh geometry={geometry} rotation={[-Math.PI / 2.35, 0, 0]} position={[0, -5, -26]}><meshStandardMaterial color="#9b7046" roughness={1} /></mesh>
}

function Scene() {
  return <>
    <color attach="background" args={['#100f0d']} />
    <fog attach="fog" args={['#9b704d', 18, 100]} />
    <ambientLight intensity={.8} />
    <directionalLight position={[-18, 18, 12]} intensity={3.1} color="#ffd7a0" />
    <pointLight position={[12, 5, -20]} intensity={90} distance={75} color="#d48a48" />
    <Dunes />
    <mesh position={[0, 10, -50]}><sphereGeometry args={[42, 48, 48]} /><meshBasicMaterial color="#c18a50" /></mesh>
    <Stars radius={90} depth={45} count={900} factor={1.4} saturation={0} fade speed={.15} />
  </>
}

const sections = ['Universe', 'Houses', 'Characters', 'Chronology', 'Codex']
export default function App() {
  const [entered, setEntered] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [webglFailed, setWebglFailed] = useState(false)
  return <main className="site-shell">
    <div className="scene" aria-hidden="true">{!webglFailed && <Canvas camera={{ position: [0, 3.5, 17], fov: 48 }} dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'low-power' }} onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true))}><Scene /></Canvas>}{webglFailed && <div className="fallback-landscape" />}</div>
    <div className="grain" aria-hidden="true" />
    <header className="topbar"><a className="wordmark" href="#home"><span className="sigil">✳</span><span>IMPERIUM <i>ARCHIVE</i></span></a><nav className="desktop-nav">{sections.map(item => <a key={item} href={'#'+item.toLowerCase()}>{item}</a>)}</nav><button className="sound-toggle" onClick={() => setSoundOn(v => !v)} aria-pressed={soundOn}><span className={'sound-dot '+(soundOn?'active':'')} /> SOUND {soundOn?'ON':'OFF'}</button></header>
    <section className={'hero '+(entered?'hero-entered':'')} id="home"><div className="hero-kicker"><span /> A FILM-CANON ENCYCLOPAEDIA <span /></div><p className="eyebrow">THE KNOWN UNIVERSE · EST. 10,191 AG</p><h1>THE IMPERIUM<br /><em>ARCHIVE</em></h1><p className="hero-subtitle">A CHRONICLE OF THE KNOWN UNIVERSE</p><div className="hero-rule"><span /></div><p className="hero-copy">History is written in the sands of Arrakis.<br />Every truth has a price. Every legend, a source.</p><button className="enter-button" onClick={() => setEntered(true)}><span>ENTER THE ARCHIVE</span><b>↗</b></button><button className="skip-button" onClick={() => setEntered(true)}>SKIP INTRODUCTION</button></section>
    <footer className="bottom-bar"><div><span className="status-mark" /> ARCHIVE STATUS: <b>INITIALISING</b></div><div className="coordinates">ARRAKIS <span>·</span> 34°N 12°E</div><div className="edition">FILM CONTINUITY <span>—</span> VOL. I</div></footer>
    <section className={'archive-panel '+(entered?'visible':'')} aria-hidden={!entered}><div className="panel-heading"><p className="eyebrow">THE IMPERIUM AWAITS</p><h2>Choose your path.</h2><p>Explore the people, powers and places that shape the known universe.</p></div><div className="portal-grid">{[['01','THE KNOWN UNIVERSE','Worlds, territories and the spice trade'],['02','GREAT HOUSES','Bloodlines, alliances and rivalries'],['03','THE PEOPLE','Lives caught in the currents of power'],['04','CHRONOLOGY','The events that changed the Imperium'],['05','THE CODEX','A growing index of film-canon knowledge']].map(([n,title,desc])=><a href="#codex" className="portal-card" key={n}><span className="portal-number">{n}</span><span className="portal-title">{title}</span><span className="portal-desc">{desc}</span><span className="portal-arrow">↗</span></a>)}</div><p className="panel-note">A WORK IN PROGRESS · DENIS VILLENEUVE FILM CONTINUITY</p></section>
  </main>
}
