import { useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

type Area = 'Universe' | 'Houses' | 'Characters' | 'Chronology' | 'Codex'
type Entry = { name: string; type: string; note: string; image: string; imageAlt: string; source: string; sourceLabel: string; detail: string; evidence: string; film: string; related: string[] }
const areas: Area[] = ['Universe', 'Houses', 'Characters', 'Chronology', 'Codex']
const worm = 'https://i.blogs.es/4adfa1/dune-gusanos/1200_900.jpeg'
const thopter = 'https://media.vanityfair.com/photos/61bb9710b1f86d4fba0a6606/master/w_2560%2Cc_limit/fa75e017-f78b-4295-aaea-653b11428ee6_large.jpg'
const harvester = 'https://hd-report.com/wp-content/uploads/2022/01/Dune-2021-harvester-4k-still-scaled.jpg'
const group = 'https://sffgazette.com/images/articles/banners/dune-part-two---paul-atreides-rides-a-massive-sandworm-in-stunning-extended-clip-ab7687.jpg'
const duel = 'https://m.media-amazon.com/images/M/MV5BZGY2NmRmOWYtN2YzNi00MDU5LTk0OGItYTY5NDdmMGRhMmJmXkEyXkFqcGc%40._V1_FMjpg_UX2160_.jpg'
const couple = 'https://images.unian.net/photos/2024_02/thumb_files/1200_0_1709135828-9410.jpg'
const cast = 'https://hips.hearstapps.com/hmg-prod/images/dune-movie-review-1634849215.jpg?crop=0.502xw%3A1.00xh%3B0.250xw%2C0&resize=1200%3A*'

const make = (name: string, type: string, note: string, image: string, detail: string, evidence: string, film: string, related: string[], source = 'https://www.warnerbros.com/movies/dune') : Entry => ({
  name, type, note, image, imageAlt: `${name} — film still from Denis Villeneuve's Dune films`, source, sourceLabel: 'Image source / film reference',
  detail, evidence, film, related
})
const archive: Record<Area, { kicker: string; title: string; description: string; entries: Entry[] }> = {
  Universe: { kicker: 'THE KNOWN UNIVERSE', title: 'Worlds of the Imperium', description: 'A visual atlas of the worlds shown or named in the released films. Each entry separates on-screen evidence from contextual interpretation.', entries: [
    make('Arrakis','DESERT WORLD','The source of melange and the home of the Fremen.',worm,'Arrakis is not merely a resource deposit. The films frame it as an ecological system, a homeland and the centre of imperial extraction. The desert shapes movement, architecture, warfare and daily survival.','Shown extensively in both films. The spice harvesters, storms, Fremen settlements and sandworms establish its ecology and strategic value.','Dune (2021) · Dune: Part Two (2024)',['Fremen','Spice melange','Sandworms','House Atreides']),
    make('Caladan','OCEAN WORLD','The ancestral home of House Atreides.',cast,'Caladan is introduced through its oceanic landscape and the Atreides household. Its visual contrast with Arrakis makes the transfer of power feel like a rupture in environment and identity.','Shown in the opening movement of Dune (2021); details beyond the depicted locations are not expanded here.','Dune (2021)',['House Atreides','Duke Leto','Paul Atreides'], 'https://www.vanityfair.com/hollywood/2021/12/awards-insider-dune-cinematography-shot-list'),
    make('Giedi Prime','HARKONNEN HOMEWORLD','A stark world associated with House Harkonnen.',duel,'The films present Giedi Prime through an austere, industrial and monochrome visual language. Its arena sequence in Part Two uses infrared-like imagery to make the Harkonnen world feel culturally and visually distinct.','The Harkonnen homeworld and its distinctive arena imagery are depicted in Dune: Part Two. Avoid treating unshown planetary geography as established fact.','Dune: Part Two (2024)',['House Harkonnen','Baron Vladimir Harkonnen','Feyd-Rautha']),
    make('Kaitain','IMPERIAL WORLD','Named in the political geography of the Imperium.',cast,'Kaitain belongs to the wider imperial setting, but the released films provide little direct visual or narrative detail about the planet. This dossier deliberately remains brief rather than importing book lore.','Reference-level film continuity only; no detailed on-screen planetary depiction is established in the two films.','Film references only',['House Corrino','Emperor Shaddam IV']),
    make('Salusa Secundus','IMPERIAL WORLD','Associated with the Emperor’s military power.',group,'The films connect Salusa Secundus with the Emperor’s Sardaukar forces. Its importance in the archive is therefore political and military, not a detailed geographical profile.','The film shows Sardaukar and identifies their imperial role; broader planetary history is not expanded beyond film evidence.','Dune (2021)',['House Corrino','Sardaukar','Emperor Shaddam IV'])
  ]},
  Houses: { kicker: 'POWER & ALLEGIANCE', title: 'The Great Houses', description: 'Dynastic power, imperial authority and the struggle to control Arrakis. Explore each house through the actions shown in the films.', entries: [
    make('House Atreides','GREAT HOUSE','A noble house entrusted with stewardship of Arrakis.',cast,'The Atreides are presented as a house whose public reputation rests on loyalty and a comparatively humane style of rule. Their transfer to Arrakis is not a simple promotion: it places them inside a political trap shaped by imperial and Harkonnen interests.','The Emperor orders the Atreides to assume control of Arrakis; the film depicts the household, military and political consequences.','Dune (2021) · Dune: Part Two (2024)',['Duke Leto','Paul Atreides','Lady Jessica','House Harkonnen']),
    make('House Harkonnen','GREAT HOUSE','The former rulers of Arrakis and rivals of House Atreides.',duel,'The Harkonnens treat Arrakis as an extractive asset. Their power is expressed through coercion, industrial scale and calculated violence. Part Two also distinguishes the Baron’s authority from Feyd-Rautha’s ambition.','The films depict Harkonnen rule on Arrakis, the attack on House Atreides and the family’s internal succession politics.','Dune (2021) · Dune: Part Two (2024)',['Baron Vladimir Harkonnen','Glossu Rabban','Feyd-Rautha','House Atreides']),
    make('House Corrino','IMPERIAL HOUSE','The ruling dynasty under Emperor Shaddam IV.',group,'House Corrino embodies the imperial centre of power. Its decisions shape the transfer of Arrakis and the balance between Great Houses. The films reveal how imperial authority depends on managing rival powers rather than simply commanding them.','The Emperor’s intervention in the Arrakis fief and his forces are explicit in the films.','Dune (2021) · Dune: Part Two (2024)',['Emperor Shaddam IV','Princess Irulan','Sardaukar','House Atreides'])
  ]},
  Characters: { kicker: 'THE PEOPLE', title: 'Lives within the Imperium', description: 'Character studies focused on motive, allegiance, agency and change. Spoilers are marked by film appearance; this first release covers both films.', entries: [
    make('Paul Atreides','CHARACTER','Heir of House Atreides whose identity changes on Arrakis.',group,'Paul begins as a young heir burdened by political expectation and unsettling visions. On Arrakis he encounters the Fremen, the consequences of imperial violence and competing interpretations of his future. Part Two examines the tension between personal attachment, political strategy and messianic expectation.','The two films directly depict his visions, training, survival, Fremen integration and rise to power. Interpretations of his motives are labelled as analysis, not objective fact.','Dune (2021) · Dune: Part Two (2024)',['Lady Jessica','Chani','Duke Leto','Stilgar','House Atreides']),
    make('Lady Jessica','CHARACTER','A Bene Gesserit and the mother of Paul Atreides.',group,'Jessica’s loyalties are layered: she is a mother, a trained Bene Gesserit and a political actor. The films place her decisions at the intersection of survival, inherited plans and the religious forces shaping the Fremen.','Her training, choices after the fall of House Atreides and role among the Fremen are depicted in both films.','Dune (2021) · Dune: Part Two (2024)',['Paul Atreides','Bene Gesserit','House Atreides','Fremen']),
    make('Chani','CHARACTER','A Fremen fighter whose perspective challenges prophecy.',couple,'Chani is not simply a guide or romantic counterpart. Part Two gives her a clear political and ethical perspective on outside control, Fremen autonomy and the use of belief as an instrument of power. Her disagreement with Paul is central to the film’s emotional and political conflict.','Her first appearances in Paul’s visions and her expanded role in the Fremen resistance are shown on screen.','Dune (2021) · Dune: Part Two (2024)',['Paul Atreides','Fremen','Stilgar','Arrakis']),
    make('Duke Leto Atreides','CHARACTER','Head of House Atreides and father of Paul.',cast,'Leto’s leadership is defined by the attempt to build trust with the Fremen while protecting his house from a hostile political arrangement. His decisions establish the moral and strategic legacy Paul inherits.','His stewardship of Arrakis, alliance efforts and fate are shown in Dune (2021).','Dune (2021)',['Paul Atreides','Lady Jessica','Gurney Halleck','House Atreides']),
    make('Stilgar','CHARACTER','A Fremen leader and guide to the Atreides survivors.',group,'Stilgar’s role evolves as the Fremen struggle becomes entangled with prophecy. The films show both his practical leadership and his growing conviction in Paul, creating tension between political judgement and religious expectation.','His leadership, relationship with Paul and response to Fremen prophecy are depicted in both films.','Dune (2021) · Dune: Part Two (2024)',['Fremen','Paul Atreides','Chani','Arrakis']),
    make('Feyd-Rautha Harkonnen','CHARACTER','A Harkonnen heir whose rise reshapes the family’s power.',duel,'Feyd-Rautha is introduced in Part Two as a charismatic and brutal contender. His arena sequence establishes both his personal violence and his usefulness within the Harkonnen succession struggle.','Depicted in Dune: Part Two; this archive does not import later book events.','Dune: Part Two (2024)',['House Harkonnen','Baron Vladimir Harkonnen','Emperor Shaddam IV']),
    make('Baron Vladimir Harkonnen','CHARACTER','The head of House Harkonnen.',duel,'The Baron’s strategy combines control of resources, intimidation and manipulation of imperial politics. His treatment of Arrakis reveals the extractive logic of Harkonnen rule.','Depicted throughout Dune (2021) and Dune: Part Two.','Dune (2021) · Dune: Part Two (2024)',['House Harkonnen','Glossu Rabban','Feyd-Rautha','House Atreides'])
  ]},
  Chronology: { kicker: 'EVENTS & CONSEQUENCES', title: 'A chronology of change', description: 'A sequence of events depicted or explicitly referenced in the two films. No invented calendar dates are assigned.', entries: [
    make('The Atreides receive Arrakis','DUNE (2021)','The Emperor transfers stewardship of the spice planet to House Atreides.',harvester,'The transfer is presented as an honour, but Leto recognises the danger of inheriting a volatile fief after the Harkonnens. The political context makes the appointment suspicious from the outset.','Explicitly depicted in the opening act of Dune (2021).','Dune (2021)',['House Atreides','House Harkonnen','Arrakis']),
    make('The Atreides arrive on Arrakis','DUNE (2021)','The household takes possession of Arrakeen and begins its new rule.',thopter,'The arrival sequence contrasts the Atreides’ ceremonial presence with the scale and hostility of the desert environment. The film introduces Arrakis as both political territory and living ecosystem.','Explicitly depicted in Dune (2021).','Dune (2021)',['Arrakis','House Atreides','Duke Leto']),
    make('The fall of House Atreides','DUNE (2021)','The Harkonnen assault destroys the Atreides position on Arrakis.',worm,'The attack exposes the limits of Leto’s political strategy and the Emperor’s role in the balance of power. Paul and Jessica survive, setting the story on a new path.','Explicitly depicted in Dune (2021).','Dune (2021)',['House Atreides','House Harkonnen','Paul Atreides','Lady Jessica']),
    make('Paul and Jessica join the Fremen','DUNE (2021)','The survivors enter Fremen society after crossing the desert.',group,'Survival becomes dependent on learning the customs and discipline of the people who know Arrakis best. The meeting also introduces competing expectations about Paul’s identity.','Explicitly depicted in the final movement of Dune (2021).','Dune (2021)',['Fremen','Paul Atreides','Lady Jessica','Chani']),
    make('Paul rises within the Fremen struggle','DUNE: PART TWO','Paul’s place among the Fremen changes as conflict escalates.',couple,'Part Two follows Paul’s increasing influence while showing disagreement among the Fremen about prophecy, strategy and the future of their people.','Explicitly depicted across Dune: Part Two.','Dune: Part Two (2024)',['Paul Atreides','Chani','Stilgar','Fremen']),
    make('The conflict reaches the Imperial centre','DUNE: PART TWO','The struggle over Arrakis culminates in a direct challenge to imperial authority.',duel,'The final movement brings the Great Houses, the Emperor and Paul’s Fremen forces into the same political confrontation. The outcome changes the balance of power but does not resolve every consequence.','Explicitly depicted in the final act of Dune: Part Two.','Dune: Part Two (2024)',['Paul Atreides','House Corrino','House Harkonnen','Arrakis'])
  ]},
  Codex: { kicker: 'REFERENCE & DISCOVERY', title: 'The Imperial Codex', description: 'Concepts, peoples, technologies and institutions that connect the films’ political and ecological systems.', entries: [
    make('Spice melange','SUBSTANCE','The resource that makes Arrakis central to imperial power.',harvester,'Melange is the economic and strategic reason control of Arrakis matters. The films connect it to heightened awareness and the functioning of interstellar civilisation. The archive treats its properties only as depicted or stated in the films.','Explicitly discussed and shown in both films, including spice harvesting and its effects.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','Spacing Guild','Fremen','Sandworms']),
    make('Fremen','PEOPLE','The people of Arrakis, adapted to life in the deep desert.',group,'The Fremen are a people with their own social structures, ecological knowledge and political goals. The films show that they are not a single-minded group: belief, strategy and the future of Arrakis are debated among them.','Their communities, practices and resistance are central to both films.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','Chani','Stilgar','Paul Atreides']),
    make('Sandworms','SPECIES','Vast desert creatures whose movement shapes life on Arrakis.',worm,'Sandworms are both an ecological force and a sacred presence in Fremen culture. Their movement makes conventional machinery dangerous in open desert and their relationship to spice is central to the planet’s ecology.','The films depict sandworm behaviour, harvesting danger and Fremen riding practices.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','Fremen','Spice melange']),
    make('Ornithopters','TECHNOLOGY','Aircraft with articulated wings used across the Imperium.',thopter,'Ornithopters are essential for travel and military operations in the desert. Their wing design and flight behaviour give the films a distinctive mechanical identity.','Multiple aircraft and flight sequences are shown in both films.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','House Atreides','House Harkonnen']),
    make('Bene Gesserit','SISTERHOOD','An influential order whose training and long-term plans shape events.',cast,'The Bene Gesserit operate through discipline, political access, selective breeding and the manipulation of belief. The films reveal parts of their programme while leaving much of the organisation’s history outside the film-only scope.','Their training, Reverend Mother authority and involvement in the Fremen prophecy are shown or discussed in both films.','Dune (2021) · Dune: Part Two (2024)',['Lady Jessica','Paul Atreides','Fremen','House Corrino']),
    make('Sardaukar','IMPERIAL MILITARY','The Emperor’s elite military force.',group,'The Sardaukar represent the Emperor’s coercive power. Their deployment in the conflict over Arrakis exposes the supposedly neutral position of imperial authority.','Their identity and military role are shown in Dune (2021), with imperial conflict continuing in Part Two.','Dune (2021) · Dune: Part Two (2024)',['House Corrino','Emperor Shaddam IV','Arrakis'])
  ]}
}

function Dunes() {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(180, 110, 180, 120)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, Math.sin(x * .035 + Math.sin(y * .018) * 2.2) * 2.8 + Math.sin(x * .012 - y * .026) * 4.8 + Math.cos(y * .055 + x * .009) * 1.1) }
    g.computeVertexNormals()
    return g
  }, [])
  return <mesh geometry={geometry} rotation={[-Math.PI / 2.35, 0, 0]} position={[0, -5, -26]}><meshStandardMaterial color="#9b7046" roughness={1} /></mesh>
}
function CameraDrift() {
  const camera = useThree(state => state.camera)
  useFrame(({ clock }) => { const t = clock.elapsedTime; camera.position.x = Math.sin(t * .075) * .42; camera.position.y = 3.5 + Math.sin(t * .11) * .12; camera.lookAt(0, 0, -20) })
  return null
}
function Scene() {
  return <><color attach="background" args={['#100f0d']} /><fog attach="fog" args={['#9b704d', 18, 100]} /><ambientLight intensity={.8} /><directionalLight position={[-18, 18, 12]} intensity={3.1} color="#ffd7a0" /><pointLight position={[12, 5, -20]} intensity={90} distance={75} color="#d48a48" /><CameraDrift /><Dunes /><Sparkles count={240} scale={[82, 18, 65]} size={1.35} speed={0.12} opacity={0.38} color="#e5c18e" /><mesh position={[0, 10, -50]}><sphereGeometry args={[42, 48, 48]} /><meshBasicMaterial color="#c18a50" /></mesh><Stars radius={90} depth={45} count={900} factor={1.4} saturation={0} fade speed={.15} /></>
}

export default function App() {
  const [active, setActive] = useState<Area | null>(null)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Entry | null>(null)
  const [webglFailed, setWebglFailed] = useState(false)
  const data = active ? archive[active] : null
  const entries = data?.entries.filter(item => (item.name + ' ' + item.type + ' ' + item.note + ' ' + item.detail).toLowerCase().includes(query.toLowerCase())) ?? []
  const openRelated = (name: string) => {
    for (const section of areas) { const found = archive[section].entries.find(entry => entry.name.toLowerCase() === name.toLowerCase()); if (found) { setActive(section); setQuery(''); setSelected(found); return } }
    setQuery(name)
  }
  return <main className="site-shell">
    <div className="scene" aria-hidden="true">{!webglFailed && <Canvas camera={{ position: [0, 3.5, 17], fov: 48 }} dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'low-power' }} onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true))}><Scene /></Canvas>}{webglFailed && <div className="fallback-landscape" />}</div>
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <button className="wordmark" onClick={() => { setActive(null); setSelected(null); setQuery('') }}><span className="sigil">✳</span><span>IMPERIUM <i>ARCHIVE</i></span></button>
      <nav className="desktop-nav" aria-label="Archive sections">{areas.map(item => <button className={active === item ? 'nav-active' : ''} key={item} onClick={() => { setActive(item); setSelected(null); setQuery('') }}>{item}</button>)}</nav>
      <span className="sound-toggle"><span className="sound-dot" /> SOUND SYSTEM IN DEVELOPMENT</span>
    </header>
    {!active ? <section className="hero" id="home">
      <div className="hero-kicker"><span /> A FILM-CANON ENCYCLOPAEDIA <span /></div><p className="eyebrow">THE KNOWN UNIVERSE · FILM CONTINUITY</p><h1>THE IMPERIUM<br /><em>ARCHIVE</em></h1><p className="hero-subtitle">A CHRONICLE OF THE KNOWN UNIVERSE</p><div className="hero-rule"><span /></div><p className="hero-copy">History is written in the sands of Arrakis.<br />Every truth has a price. Every legend, a source.</p><button className="enter-button" onClick={() => setActive('Universe')}><span>ENTER THE ARCHIVE</span><b>↗</b></button><p className="intro-note">DUNE (2021) · DUNE: PART TWO (2024)</p>
    </section> : <section className="archive-panel visible">
      {selected ? <article className="dossier">
        <button className="back-button" onClick={() => setSelected(null)}>← BACK TO {active.toUpperCase()}</button>
        <div className="dossier-image"><img src={selected.image} alt={selected.imageAlt} /><span>{selected.film}</span></div>
        <div className="dossier-heading"><p className="eyebrow">{selected.type} · FILM CANON</p><h2>{selected.name}</h2><p>{selected.note}</p></div>
        <div className="dossier-copy"><h3>Overview</h3><p>{selected.detail}</p><h3>Evidence & scope</h3><p>{selected.evidence}</p><h3>Film appearances</h3><p>{selected.film}</p><h3>Related records</h3><div className="related-links">{selected.related.map(name => <button key={name} onClick={() => openRelated(name)}>{name} ↗</button>)}</div><a className="image-credit" href={selected.source} target="_blank" rel="noreferrer">{selected.sourceLabel} ↗</a></div>
      </article> : <>
        <div className="panel-heading"><p className="eyebrow">{data?.kicker}</p><h2>{data?.title}</h2><p>{data?.description}</p></div>
        <div className="archive-tools"><button className="back-button" onClick={() => { setActive(null); setQuery('') }}>← RETURN TO ARRIVAL</button><input aria-label="Search this section" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search this section..." /></div>
        <div className="entry-grid">{entries.map((entry, i) => <button className="entry-card image-card" key={entry.name} onClick={() => setSelected(entry)}><img src={entry.image} alt={entry.imageAlt} loading="lazy" /><span className="entry-index">{String(i + 1).padStart(2, '0')} / {active?.toUpperCase()}</span><span className="entry-type">{entry.type}</span><h3>{entry.name}</h3><p>{entry.note}</p><span className="entry-status">OPEN DOSSIER ↗</span></button>)}</div>
        {entries.length === 0 && <p className="empty-state">No entries match that search.</p>}
        <p className="panel-note">FILM CONTINUITY ONLY · EVIDENCE AND INTERPRETATION ARE KEPT DISTINCT</p>
      </>}
    </section>}
    <footer className="bottom-bar"><div><span className="status-mark" /> ARCHIVE STATUS: <b>CONTENT EXPANSION</b></div><div className="coordinates">ARRAKIS <span>·</span> THE IMPERIUM</div><div className="edition">FILM CONTINUITY <span>—</span> VOL. I</div></footer>
  </main>
}
