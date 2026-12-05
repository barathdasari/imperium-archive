import { useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

type Area = 'Universe' | 'Houses' | 'Characters' | 'Chronology' | 'Codex'
const areas: Area[] = ['Universe', 'Houses', 'Characters', 'Chronology', 'Codex']
const archive: Record<Area, { kicker: string; title: string; description: string; entries: { name: string; type: string; note: string }[] }> = {
  Universe: { kicker: 'THE KNOWN UNIVERSE', title: 'Worlds of the Imperium', description: 'Explore the planets and environments represented in the two released films. Entries will distinguish what the films show from what can only be inferred.', entries: [
    { name: 'Arrakis', type: 'DESERT WORLD', note: 'The central setting of the two-film story.' },
    { name: 'Caladan', type: 'PLANET', note: 'The Atreides homeworld seen in the first film.' },
    { name: 'Giedi Prime', type: 'PLANET', note: 'The Harkonnen homeworld.' },
    { name: 'Kaitain', type: 'IMPERIAL WORLD', note: 'A world referenced in the film continuity.' },
    { name: 'Salusa Secundus', type: 'IMPERIAL WORLD', note: 'A world associated with the Emperor’s forces.' },
  ] },
  Houses: { kicker: 'POWER & ALLEGIANCE', title: 'The Great Houses', description: 'Political power in the Imperium is shaped by dynastic interests, loyalty, rivalry and control of resources.', entries: [
    { name: 'House Atreides', type: 'GREAT HOUSE', note: 'A noble house at the centre of the first film.' },
    { name: 'House Harkonnen', type: 'GREAT HOUSE', note: 'The rival house whose rule over Arrakis precedes the Atreides.' },
    { name: 'House Corrino', type: 'IMPERIAL HOUSE', note: 'The ruling imperial dynasty in the film story.' },
  ] },
  Characters: { kicker: 'THE PEOPLE', title: 'Lives within the Imperium', description: 'Character dossiers will examine motivations, loyalties, relationships and development across the films, with spoiler boundaries.', entries: [
    { name: 'Paul Atreides', type: 'CHARACTER', note: 'Heir of House Atreides.' },
    { name: 'Lady Jessica', type: 'CHARACTER', note: 'A member of House Atreides and the Bene Gesserit.' },
    { name: 'Duke Leto Atreides', type: 'CHARACTER', note: 'Head of House Atreides.' },
    { name: 'Chani', type: 'CHARACTER', note: 'A Fremen warrior.' },
    { name: 'Baron Vladimir Harkonnen', type: 'CHARACTER', note: 'Head of House Harkonnen.' },
  ] },
  Chronology: { kicker: 'EVENTS & CONSEQUENCES', title: 'A chronology of change', description: 'A film-only timeline, organised by events depicted or explicitly referenced on screen. Dates will be included only where the films establish them.', entries: [
    { name: 'The Atreides transfer to Arrakis', type: 'DUNE (2021)', note: 'The beginning of the Atreides stewardship of Arrakis.' },
    { name: 'The fall of House Atreides', type: 'DUNE (2021)', note: 'A turning point in the conflict over Arrakis.' },
    { name: 'Paul among the Fremen', type: 'DUNE: PART TWO', note: 'The story follows Paul’s integration into Fremen life.' },
  ] },
  Codex: { kicker: 'REFERENCE & DISCOVERY', title: 'The Imperial Codex', description: 'A searchable index connecting people, places, organisations, technologies and concepts across the films.', entries: [
    { name: 'The Spice Melange', type: 'SUBSTANCE', note: 'A resource central to the Imperium and the story.' },
    { name: 'Bene Gesserit', type: 'SISTERHOOD', note: 'An influential organisation with a long-term programme.' },
    { name: 'Fremen', type: 'PEOPLE', note: 'The indigenous people of Arrakis.' },
    { name: 'Sandworms', type: 'SPECIES', note: 'Enormous desert creatures of Arrakis.' },
    { name: 'Ornithopters', type: 'TECHNOLOGY', note: 'Aircraft used across the film story.' },
  ] },
}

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

function CameraDrift() {
  const camera = useThree(state => state.camera)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    camera.position.x = Math.sin(t * 0.075) * 0.42
    camera.position.y = 3.5 + Math.sin(t * 0.11) * 0.12
    camera.lookAt(0, 0, -20)
  })
  return null
}

function Scene() {
  return <>
    <color attach="background" args={['#100f0d']} />
    <fog attach="fog" args={['#9b704d', 18, 100]} />
    <ambientLight intensity={.8} />
    <directionalLight position={[-18, 18, 12]} intensity={3.1} color="#ffd7a0" />
    <pointLight position={[12, 5, -20]} intensity={90} distance={75} color="#d48a48" />
    <CameraDrift />
    <Dunes />
    <Sparkles count={240} scale={[82, 18, 65]} size={1.35} speed={0.12} opacity={0.38} color="#e5c18e" />
    <mesh position={[0, 10, -50]}><sphereGeometry args={[42, 48, 48]} /><meshBasicMaterial color="#c18a50" /></mesh>
    <Stars radius={90} depth={45} count={900} factor={1.4} saturation={0} fade speed={.15} />
  </>
}

export default function App() {
  const [active, setActive] = useState<Area | null>(null)
  const [query, setQuery] = useState('')
  const [webglFailed, setWebglFailed] = useState(false)
  const selected = active ? archive[active] : null
  const entries = selected?.entries.filter(item => (item.name + ' ' + item.type + ' ' + item.note).toLowerCase().includes(query.toLowerCase())) ?? []

  return <main className="site-shell">
    <div className="scene" aria-hidden="true">{!webglFailed && <Canvas camera={{ position: [0, 3.5, 17], fov: 48 }} dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'low-power' }} onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true))}><Scene /></Canvas>}{webglFailed && <div className="fallback-landscape" />}</div>
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <button className="wordmark" onClick={() => { setActive(null); setQuery('') }}><span className="sigil">✳</span><span>IMPERIUM <i>ARCHIVE</i></span></button>
      <nav className="desktop-nav" aria-label="Archive sections">{areas.map(item => <button className={active === item ? 'nav-active' : ''} key={item} onClick={() => { setActive(item); setQuery('') }}>{item}</button>)}</nav>
      <span className="sound-toggle"><span className="sound-dot" /> SOUND SYSTEM IN DEVELOPMENT</span>
    </header>

    {!active ? <section className="hero" id="home">
      <div className="hero-kicker"><span /> A FILM-CANON ENCYCLOPAEDIA <span /></div>
      <p className="eyebrow">THE KNOWN UNIVERSE · FILM CONTINUITY</p>
      <h1>THE IMPERIUM<br /><em>ARCHIVE</em></h1>
      <p className="hero-subtitle">A CHRONICLE OF THE KNOWN UNIVERSE</p>
      <div className="hero-rule"><span /></div>
      <p className="hero-copy">History is written in the sands of Arrakis.<br />Every truth has a price. Every legend, a source.</p>
      <button className="enter-button" onClick={() => setActive('Universe')}><span>ENTER THE ARCHIVE</span><b>↗</b></button>
      <p className="intro-note">DUNE (2021) · DUNE: PART TWO (2024)</p>
    </section> : <section className="archive-panel visible">
      <div className="panel-heading"><p className="eyebrow">{selected?.kicker}</p><h2>{selected?.title}</h2><p>{selected?.description}</p></div>
      <div className="archive-tools"><button className="back-button" onClick={() => { setActive(null); setQuery('') }}>← RETURN TO ARRIVAL</button><input aria-label="Search this section" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search this section..." /></div>
      <div className="entry-grid">{entries.map((entry, i) => <article className="entry-card" key={entry.name}><span className="entry-index">{String(i + 1).padStart(2, '0')} / {active?.toUpperCase()}</span><span className="entry-type">{entry.type}</span><h3>{entry.name}</h3><p>{entry.note}</p><span className="entry-status">DOSSIER IN DEVELOPMENT</span></article>)}</div>
      {entries.length === 0 && <p className="empty-state">No entries match that search.</p>}
      <p className="panel-note">FILM CONTINUITY ONLY · ENTRY SUMMARIES ARE INITIAL INDEX NOTES, NOT COMPLETE DOSSIERS</p>
    </section>}

    <footer className="bottom-bar"><div><span className="status-mark" /> ARCHIVE STATUS: <b>FOUNDATION</b></div><div className="coordinates">ARRAKIS <span>·</span> THE IMPERIUM</div><div className="edition">FILM CONTINUITY <span>—</span> VOL. I</div></footer>
  </main>
}
