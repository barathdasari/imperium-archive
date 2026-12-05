import { useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { imageAssets, archiveGraphic } from './data/imageAssets'

type Area = 'Universe' | 'Imperium' | 'Houses' | 'Characters' | 'Chronology' | 'Codex'
type Entry = { name: string; type: string; note: string; image: string; imageAlt: string; source: string; sourceLabel: string; detail: string; evidence: string; film: string; related: string[] }
const areas: Area[] = ['Universe', 'Imperium', 'Houses', 'Characters', 'Chronology', 'Codex']
const { shaiHulud: worm, ornithopter: thopter, spiceHarvester: harvester, paulSandworm: group, duel, paulChani: couple, caladan, giediPrime: giedi, emperor: imperial, sardaukar, beneGesserit: sisterhood, houseAtreides: atreides, duncan, rabban, jamis, paul, jessica, leto, chani, stilgar, feydRautha: feyd, baron, gurney, irulan, liet } = imageAssets
const unpictured = (label: string) => archiveGraphic(label)


const make = (name: string, type: string, note: string, image: string, detail: string, evidence: string, film: string, related: string[], source = image.includes('/archive-graphics/') ? '' : image === paul ? 'https://www.pinterest.com/pin/personajes--47358233574512907/' : image === jessica ? 'https://www.noobz.ro/2025/03/03/scena-bene-gesserit-rebecca-ferguson-si-a-dorit-cu-disperare-in-dune-prima-parte/' : image === leto ? 'https://www.fotogramas.es/noticias-cine/a38026266/dune-oscar-isaac-desnudo-integral/' : image === chani ? 'https://www.inverse.com/entertainment/dune-2-chani-change-religion-writer-jon-spaihts' : image === stilgar ? 'https://elcomercio.pe/mag/fama/dune-parte-2-tiene-escenas-post-creditos-duna-2-pelicula-post-credits-scene-nnda-nnlt-noticia/' : image === feyd ? 'https://www.digitalspy.com/movies/a60327802/caught-stealing-austin-butler-darren-aronofsky/' : image === baron ? 'https://www.inverse.com/entertainment/abolish-the-fat-villain-trope' : image === gurney ? 'https://nerdbot.com/2021/10/25/spoiling-dune-the-one-thing-gurney-halleck-doesnt-do/' : image === irulan ? 'https://www.vogue.co.uk/article/dune-part-two-costumes-jacqueline-west-interview' : image === liet ? 'https://wall.alphacoders.com/big.php?i=1159308' : image === sisterhood ? 'https://thefilmexperience.net/blog/2022/3/22/oscar-volley-best-costume-design-makeup-hairstyling.html' : image === atreides ? 'https://www.vanityfair.com/hollywood/2020/04/dune-first-look-timothee-chalamet-zendaya' : image === duncan ? 'https://www.inverse.com/entertainment/dune-star-wars-jason-momoa-spoilers' : image === rabban ? 'https://www.kino.de/film/dune-2021/news/dune-darum-ist-mcu-star-dave-bautista-so-stolz-auf-die-sci-fi-verfilmung/' : image === jamis ? 'https://www.filmstarts.de/personen/196990/bilder/detail/?cmediafile=21855093' : image === worm ? 'https://www.3djuegos.com/tv-series/noticias/shai-hulud-gran-protagoniza-sombra-saga-dune-sigue-siendo-autentico-misterio-para-muchos-fans' : image === thopter ? 'https://www.inverse.com/entertainment/dune-blu-ray-special-features-sandworms' : image === harvester ? 'https://hd-report.com/2022/01/13/dune-2021-4k-blu-ray-vs-streaming-4k-video-comparison/' : image === group ? 'https://sffgazette.com/sci_fi/dune/dune-part-two---paul-atreides-rides-a-massive-sandworm-in-stunning-extended-clip-a7687' : image === duel ? 'https://www.imdb.com/title/tt15239678/mediaviewer/rm2403615233/' : image === couple ? 'https://www.unian.net/lite/kino/dyuna-2-oglyad-drugoji-chastini-naukovo-nantastichnogo-shedevru-deni-vilneva-recenziya-na-film-12558033.html' : image === caladan ? 'https://www.truenorth.is/showcase/dune' : image === giedi ? 'https://www.kpbs.org/news/arts-culture/2024/03/08/dune-cinematographer-greig-fraser-sheds-light-on-his-craft' : image === imperial ? 'https://www.sciencefictionclassics.com/who-was-padishah-emperor-shaddam-iv/' : image === sardaukar ? 'https://www.space.com/dune-movie-review' : image === sisterhood ? 'https://www.patheos.com/blogs/occulturalcontext/2024/04/occulture-of-dune-part-one/' : 'https://www.esquire.com/entertainment/movies/a38023702/dune-movie-2021-review/') : Entry => ({
  name, type, note, image, imageAlt: image.includes('/archive-graphics/') ? `${name} — archival graphic; no direct film visual verified` : `${name} — subject-matched visual reference from Denis Villeneuve's Dune films`, source, sourceLabel: image.includes('/archive-graphics/') ? 'ARCHIVE GRAPHIC · NOT A FILM STILL' : 'IMAGE SOURCE / FILM REFERENCE',
  detail, evidence, film, related
})
const archive: Record<Area, { kicker: string; title: string; description: string; entries: Entry[] }> = {
  Universe: { kicker: 'THE KNOWN UNIVERSE', title: 'Worlds of the Imperium', description: 'A visual atlas of the worlds shown or named in the released films. Each entry separates on-screen evidence from contextual interpretation.', entries: [
    make('Arrakis','DESERT WORLD','The source of melange and the home of the Fremen.',worm,'Arrakis is not merely a resource deposit. The films frame it as an ecological system, a homeland and the centre of imperial extraction. The desert shapes movement, architecture, warfare and daily survival.','Shown extensively in both films. The spice harvesters, storms, Fremen settlements and sandworms establish its ecology and strategic value.','Dune (2021) · Dune: Part Two (2024)',['Fremen','Spice melange','Sandworms','House Atreides']),
    make('Caladan','OCEAN WORLD','The ancestral home of House Atreides.',caladan,'Caladan is introduced through its oceanic landscape and the Atreides household. Its visual contrast with Arrakis makes the transfer of power feel like a rupture in environment and identity.','Shown in the opening movement of Dune (2021); details beyond the depicted locations are not expanded here.','Dune (2021)',['House Atreides','Duke Leto','Paul Atreides'], 'https://www.vanityfair.com/hollywood/2021/12/awards-insider-dune-cinematography-shot-list'),
    make('Giedi Prime','HARKONNEN HOMEWORLD','A stark world associated with House Harkonnen.',giedi,'The films present Giedi Prime through an austere, industrial and monochrome visual language. Its arena sequence in Part Two uses infrared-like imagery to make the Harkonnen world feel culturally and visually distinct.','The Harkonnen homeworld and its distinctive arena imagery are depicted in Dune: Part Two. Avoid treating unshown planetary geography as established fact.','Dune: Part Two (2024)',['House Harkonnen','Baron Vladimir Harkonnen','Feyd-Rautha']),
    make('Kaitain','IMPERIAL WORLD','Named in the political geography of the Imperium.',unpictured('KAITAIN'),'Kaitain belongs to the wider imperial setting, but the released films provide little direct visual or narrative detail about the planet. This dossier deliberately remains brief rather than importing book lore.','Reference-level film continuity only; no detailed on-screen planetary depiction is established in the two films.','Film references only',['House Corrino','Emperor Shaddam IV']),
    make('Salusa Secundus','IMPERIAL WORLD','Associated with the Emperor’s military power.',unpictured('SALUSA SECUNDUS'),'The films connect Salusa Secundus with the Emperor’s Sardaukar forces. Its importance in the archive is therefore political and military, not a detailed geographical profile.','The film shows Sardaukar and identifies their imperial role; broader planetary history is not expanded beyond film evidence.','Dune (2021)',['House Corrino','Sardaukar','Emperor Shaddam IV'])
  ]},
  Imperium: { kicker: 'ORDERS, INSTITUTIONS & INFLUENCE', title: 'The Powers behind the Throne', description: 'The institutions that shape imperial life beyond the Great Houses. This section stays within what the two released films establish.', entries: [
    make('Bene Gesserit','SISTERHOOD','A political and religiously influential sisterhood operating across the Imperium.',sisterhood,'The Bene Gesserit cultivate influence through training, access to ruling families and long-term planning. The films reveal only part of their programme: their internal hierarchy, the Reverend Mothers’ authority, Jessica’s training and the use of prophecy as a political instrument. The order should not be reduced to a single motive; its members do not always act in identical ways.','Film evidence: the Reverend Mother’s test of Paul, Jessica’s training and the conversations about the Missionaria Protectiva and the Fremen prophecy. Wider institutional history is intentionally left outside this film-only dossier.','Dune (2021) · Dune: Part Two (2024)',['Lady Jessica','Paul Atreides','Reverend Mother Mohiam','Fremen']),
    make('Spacing Guild','INTERSTELLAR INSTITUTION','An institution connected to the Imperium’s dependence on spice for space travel.',unpictured('SPACING GUILD'),'The films establish the central relationship between spice and interstellar travel, making the Guild a crucial part of the wider political economy even though its members and internal operations receive little screen time. This entry distinguishes the Guild’s strategic importance from details the films do not actually show.','The Guild is referenced in dialogue and through the political importance of spice. The films do not provide a full institutional portrait, so claims about its internal structure are not expanded here.','Dune (2021) · Dune: Part Two (2024)',['Spice melange','Arrakis','House Corrino']),
    make('CHOAM','IMPERIAL ECONOMIC BODY','A commercial institution referenced in the political economy of the Imperium.',unpictured('CHOAM'),'CHOAM belongs to the economic vocabulary of the films’ Imperium. The released films do not explain its full governance or corporate structure. Its archive entry therefore focuses on the way commercial interests and resource control frame the struggle over Arrakis rather than importing a detailed book-based model.','Reference-level film continuity. The films establish the economic stakes of spice and Arrakis but do not stage a detailed CHOAM boardroom or institutional exposition.','Dune (2021) · Dune: Part Two (2024)',['Spice melange','Arrakis','Great Houses']),
    make('Sardaukar','IMPERIAL MILITARY','The Emperor’s elite military force and instrument of imperial coercion.',sardaukar,'The Sardaukar are more than anonymous soldiers: their presence signals the Emperor’s direct involvement in the conflict. Their deployment reveals the fragility of imperial neutrality and the extent to which the throne will intervene to preserve its position.','Their identity, ritualised preparation and military role are shown or discussed in Dune (2021); imperial conflict continues in Part Two.','Dune (2021) · Dune: Part Two (2024)',['House Corrino','Emperor Shaddam IV','Arrakis']),
    make('Mentats','HUMAN COMPUTERS','Highly trained human analysts who perform complex calculations and strategic reasoning.',unpictured('MENTATS'),'The films briefly establish Mentats as specialised human intellects within the Imperium. Their presence reflects a society that relies on trained human capability for forms of analysis and computation. The archive does not infer a complete training system from the limited screen evidence.','Thufir Hawat and Piter de Vries are identified through their roles and behaviour; the films provide only a partial account of Mentat practice.','Dune (2021) · Dune: Part Two (2024)',['Thufir Hawat','Piter de Vries','House Atreides','House Harkonnen']),
    make('Fremen Resistance','PEOPLE & POLITICAL MOVEMENT','The organised struggle of Arrakis’s indigenous people against outside rule.',group,'Fremen resistance is not a uniform movement with one uncontested strategy. Part Two makes visible the debate between those who embrace prophetic leadership and those who prioritise autonomy and material liberation. This distinction is essential to understanding Chani’s perspective and Stilgar’s choices.','Depicted through Fremen communities, raids, debates and the escalation of conflict across both films.','Dune (2021) · Dune: Part Two (2024)',['Fremen','Chani','Stilgar','Paul Atreides','Arrakis'])
  ]},
  Houses: { kicker: 'POWER & ALLEGIANCE', title: 'The Great Houses', description: 'Dynastic power, imperial authority and the struggle to control Arrakis. Explore each house through the actions shown in the films.', entries: [
    make('House Atreides','GREAT HOUSE','A noble house entrusted with stewardship of Arrakis.', atreides,'The Atreides are presented as a house whose public reputation rests on loyalty and a comparatively humane style of rule. Their transfer to Arrakis is not a simple promotion: it places them inside a political trap shaped by imperial and Harkonnen interests.','The Emperor orders the Atreides to assume control of Arrakis; the film depicts the household, military and political consequences.','Dune (2021) · Dune: Part Two (2024)',['Duke Leto','Paul Atreides','Lady Jessica','House Harkonnen']),
    make('House Harkonnen','GREAT HOUSE','The former rulers of Arrakis and rivals of House Atreides.',giedi,'The Harkonnens treat Arrakis as an extractive asset. Their power is expressed through coercion, industrial scale and calculated violence. Part Two also distinguishes the Baron’s authority from Feyd-Rautha’s ambition.','The films depict Harkonnen rule on Arrakis, the attack on House Atreides and the family’s internal succession politics.','Dune (2021) · Dune: Part Two (2024)',['Baron Vladimir Harkonnen','Glossu Rabban','Feyd-Rautha','House Atreides']),
    make('House Corrino','IMPERIAL HOUSE','The ruling dynasty under Emperor Shaddam IV.',imperial,'House Corrino embodies the imperial centre of power. Its decisions shape the transfer of Arrakis and the balance between Great Houses. The films reveal how imperial authority depends on managing rival powers rather than simply commanding them.','The Emperor’s intervention in the Arrakis fief and his forces are explicit in the films.','Dune (2021) · Dune: Part Two (2024)',['Emperor Shaddam IV','Princess Irulan','Sardaukar','House Atreides'])
  ]},
  Characters: { kicker: 'THE PEOPLE', title: 'Lives within the Imperium', description: 'Character studies focused on motive, allegiance, agency and change. Spoilers are marked by film appearance; this first release covers both films.', entries: [
    make('Paul Atreides','CHARACTER','Heir of House Atreides whose identity changes on Arrakis.',paul,'Paul begins as a young heir burdened by political expectation and unsettling visions. On Arrakis he encounters the Fremen, the consequences of imperial violence and competing interpretations of his future. Part Two examines the tension between personal attachment, political strategy and messianic expectation.','The two films directly depict his visions, training, survival, Fremen integration and rise to power. Interpretations of his motives are labelled as analysis, not objective fact.','Dune (2021) · Dune: Part Two (2024)',['Lady Jessica','Chani','Duke Leto','Stilgar','House Atreides']),
    make('Lady Jessica','CHARACTER','A Bene Gesserit and the mother of Paul Atreides.',jessica,'Jessica’s loyalties are layered: she is a mother, a trained Bene Gesserit and a political actor. The films place her decisions at the intersection of survival, inherited plans and the religious forces shaping the Fremen.','Her training, choices after the fall of House Atreides and role among the Fremen are depicted in both films.','Dune (2021) · Dune: Part Two (2024)',['Paul Atreides','Bene Gesserit','House Atreides','Fremen']),
    make('Chani','CHARACTER','A Fremen fighter whose perspective challenges prophecy.',chani,'Chani is not simply a guide or romantic counterpart. Part Two gives her a clear political and ethical perspective on outside control, Fremen autonomy and the use of belief as an instrument of power. Her disagreement with Paul is central to the film’s emotional and political conflict.','Her first appearances in Paul’s visions and her expanded role in the Fremen resistance are shown on screen.','Dune (2021) · Dune: Part Two (2024)',['Paul Atreides','Fremen','Stilgar','Arrakis']),
    make('Duke Leto Atreides','CHARACTER','Head of House Atreides and father of Paul.',leto,'Leto’s leadership is defined by the attempt to build trust with the Fremen while protecting his house from a hostile political arrangement. His decisions establish the moral and strategic legacy Paul inherits.','His stewardship of Arrakis, alliance efforts and fate are shown in Dune (2021).','Dune (2021)',['Paul Atreides','Lady Jessica','Gurney Halleck','House Atreides']),
    make('Stilgar','CHARACTER','A Fremen leader and guide to the Atreides survivors.',stilgar,'Stilgar’s role evolves as the Fremen struggle becomes entangled with prophecy. The films show both his practical leadership and his growing conviction in Paul, creating tension between political judgement and religious expectation.','His leadership, relationship with Paul and response to Fremen prophecy are depicted in both films.','Dune (2021) · Dune: Part Two (2024)',['Fremen','Paul Atreides','Chani','Arrakis']),
    make('Feyd-Rautha Harkonnen','CHARACTER','A Harkonnen heir whose rise reshapes the family’s power.',feyd,'Feyd-Rautha is introduced in Part Two as a charismatic and brutal contender. His arena sequence establishes both his personal violence and his usefulness within the Harkonnen succession struggle.','Depicted in Dune: Part Two; this archive does not import later book events.','Dune: Part Two (2024)',['House Harkonnen','Baron Vladimir Harkonnen','Emperor Shaddam IV']),
    make('Baron Vladimir Harkonnen','CHARACTER','The head of House Harkonnen.',baron,'The Baron’s strategy combines control of resources, intimidation and manipulation of imperial politics. His treatment of Arrakis reveals the extractive logic of Harkonnen rule.','Depicted throughout Dune (2021) and Dune: Part Two.','Dune (2021) · Dune: Part Two (2024)',['House Harkonnen','Glossu Rabban','Feyd-Rautha','House Atreides']),
    make('Gurney Halleck','CHARACTER','A loyal Atreides warrior, musician and weapons instructor.',gurney,'Gurney is one of the household’s most capable fighters and a formative influence on Paul. His relationship with the Atreides is expressed through loyalty, practical instruction and a personal history of violence under Harkonnen rule.','His role as Atreides weapons instructor and his return during the conflict in Part Two are shown on screen.','Dune (2021) · Dune: Part Two (2024)',['Paul Atreides','Duke Leto','House Atreides','House Harkonnen']),
    make('Duncan Idaho','CHARACTER','An Atreides swordmaster and trusted agent.',duncan,'Duncan is both a formidable fighter and a trusted bridge between the Atreides and the Fremen. His mission to make contact with the Fremen demonstrates Leto’s attempt to build a political relationship beyond military occupation.','His reconnaissance mission, combat and relationship with Paul are depicted in Dune (2021).','Dune (2021)',['Paul Atreides','Duke Leto','Fremen','House Atreides']),
    make('Emperor Shaddam IV','CHARACTER','The sovereign whose decision sets the Arrakis conflict in motion.',imperial,'Shaddam’s power rests on the balance between the throne and the Great Houses. His decision to transfer Arrakis to the Atreides appears to be an honour but is revealed as part of a political manoeuvre. Part Two brings the consequences of that decision directly to the imperial court.','Named and discussed in Dune (2021); appears directly in the final political confrontation of Dune: Part Two.','Dune (2021) · Dune: Part Two (2024)',['House Corrino','Princess Irulan','Sardaukar','House Atreides']),
    make('Princess Irulan','CHARACTER','A member of House Corrino and daughter of the Emperor.',irulan,'Irulan is introduced as an observer of imperial politics whose position gives her access to the centre of power. Part Two uses her perspective to frame the political consequences of the Emperor’s decisions. Her role should not be expanded into later events beyond the films.','Appears in Dune: Part Two; her identity and relationship to the Emperor are established on screen.','Dune: Part Two (2024)',['House Corrino','Emperor Shaddam IV','Paul Atreides']),
    make('Liet-Kynes','CHARACTER','The Imperial Ecologist on Arrakis.',liet,'Kynes occupies a rare position between imperial administration and Fremen society. The film’s portrayal makes ecological knowledge inseparable from political allegiance: understanding Arrakis means understanding the people who have adapted to it.','Depicted in Dune (2021) during the Atreides’ inspection of Arrakis and the desert crisis.','Dune (2021)',['Arrakis','Fremen','House Atreides','Sandworms']),
    make('Reverend Mother Mohiam','CHARACTER','A senior Bene Gesserit who tests Paul and advises the Emperor.',sisterhood,'Mohiam represents the authority and discipline of the Bene Gesserit. Her interactions with Paul and the imperial household show how the sisterhood works through both personal tests and high-level political influence.','Her test of Paul and later imperial conversations are depicted in both films.','Dune (2021) · Dune: Part Two (2024)',['Bene Gesserit','Paul Atreides','Lady Jessica','House Corrino']),
    make('Glossu Rabban','CHARACTER','A Harkonnen commander tasked with enforcing control of Arrakis.',rabban,'Rabban is used by the Baron as an instrument of brutal occupation. His approach to rule contrasts with the political calculation around Feyd-Rautha and exposes the limits of coercion as a strategy for controlling the desert.','Depicted as the Harkonnen enforcer on Arrakis in both films.','Dune (2021) · Dune: Part Two (2024)',['House Harkonnen','Baron Vladimir Harkonnen','Feyd-Rautha','Arrakis']),
    make('Jamis','CHARACTER','A Fremen whose encounter with Paul marks a turning point.',jamis,'Jamis’s challenge forces Paul to confront the consequences of entering Fremen society. The encounter is not simply a test of skill: it establishes the seriousness of Fremen custom and the cost of survival within a community.','His challenge and its aftermath are depicted in Dune (2021).','Dune (2021)',['Paul Atreides','Fremen','Stilgar','Chani'])
,
    make('Thufir Hawat','MENTAT · ATREIDES','The Atreides Mentat and one of Duke Leto’s senior advisers.',unpictured('THUFIR HAWAT'),'Thufir Hawat serves House Atreides as a strategic adviser whose analytical skill is central to the household’s planning. The film places him among the people trying to understand the danger surrounding the transfer to Arrakis. His later fate is not shown in the released films covered here.','Appears in Dune (2021) as an Atreides adviser and Mentat. The dossier does not extend his story beyond the film material.','Dune (2021)',['House Atreides','Duke Leto Atreides','Paul Atreides','Mentats']),
    make('Piter de Vries','MENTAT · HARKONNEN','The twisted Mentat who serves Baron Harkonnen.',unpictured('PITER DE VRIES'),'Piter de Vries is the Harkonnen counterpart to the Atreides’ Thufir Hawat: a Mentat whose intelligence is directed toward manipulation and the Baron’s plans. His presence makes clear that specialised analysis is not inherently ethical; its purpose depends on the power that commands it.','Appears in Dune (2021) as the Baron’s Mentat and participates in the Harkonnen plan against House Atreides.','Dune (2021)',['House Harkonnen','Baron Vladimir Harkonnen','Mentats','Thufir Hawat']),
    make('Dr. Wellington Yueh','SUK DOCTOR','The Atreides physician whose betrayal enables the Harkonnen attack.',unpictured('DR WELLINGTON YUEH'),'Yueh is trusted within the Atreides household as its Suk doctor. His actions become a decisive vulnerability in the defence of Arrakeen. The film frames his betrayal through coercion and personal loss, without making the consequences any less catastrophic for the household.','His medical role, conditioning and betrayal are depicted in Dune (2021).','Dune (2021)',['House Atreides','Duke Leto Atreides','Baron Vladimir Harkonnen','Fall of House Atreides']),
    make('Shadout Mapes','FREMEN HOUSEKEEPER','A Fremen woman serving within the Atreides residence on Arrakis.',unpictured('SHADOUT MAPES'),'Mapes is an early point of contact between the Atreides household and Fremen culture. Her encounter with Jessica is shaped by ritual, coded language and the expectations attached to the prophecy. The scene demonstrates how political and religious meanings are already present in ordinary interactions on Arrakis.','Appears in Dune (2021) during Jessica’s encounter with the household’s Fremen staff.','Dune (2021)',['Lady Jessica','Fremen','Arrakis','Bene Gesserit'])
  ]},
  Chronology: { kicker: 'EVENTS & CONSEQUENCES', title: 'A chronology of change', description: 'A sequence of events depicted or explicitly referenced in the two films. No invented calendar dates are assigned.', entries: [
    make('The Atreides receive Arrakis','DUNE (2021)','The Emperor transfers stewardship of the spice planet to House Atreides.',atreides,'The transfer is presented as an honour, but Leto recognises the danger of inheriting a volatile fief after the Harkonnens. The political context makes the appointment suspicious from the outset.','Explicitly depicted in the opening act of Dune (2021).','Dune (2021)',['House Atreides','House Harkonnen','Arrakis']),
    make('The Atreides arrive on Arrakis','DUNE (2021)','The household takes possession of Arrakeen and begins its new rule.',thopter,'The arrival sequence contrasts the Atreides’ ceremonial presence with the scale and hostility of the desert environment. The film introduces Arrakis as both political territory and living ecosystem.','Explicitly depicted in Dune (2021).','Dune (2021)',['Arrakis','House Atreides','Duke Leto']),
    make('The fall of House Atreides','DUNE (2021)','The Harkonnen assault destroys the Atreides position on Arrakis.',unpictured('FALL OF HOUSE ATREIDES'),'The attack exposes the limits of Leto’s political strategy and the Emperor’s role in the balance of power. Paul and Jessica survive, setting the story on a new path.','Explicitly depicted in Dune (2021).','Dune (2021)',['House Atreides','House Harkonnen','Paul Atreides','Lady Jessica']),
    make('Paul and Jessica join the Fremen','DUNE (2021)','The survivors enter Fremen society after crossing the desert.',unpictured('FIRST FREMEN CONTACT'),'Survival becomes dependent on learning the customs and discipline of the people who know Arrakis best. The meeting also introduces competing expectations about Paul’s identity.','Explicitly depicted in the final movement of Dune (2021).','Dune (2021)',['Fremen','Paul Atreides','Lady Jessica','Chani']),
    make('Paul rises within the Fremen struggle','DUNE: PART TWO','Paul’s place among the Fremen changes as conflict escalates.',couple,'Part Two follows Paul’s increasing influence while showing disagreement among the Fremen about prophecy, strategy and the future of their people.','Explicitly depicted across Dune: Part Two.','Dune: Part Two (2024)',['Paul Atreides','Chani','Stilgar','Fremen']),
    make('The conflict reaches the Imperial centre','DUNE: PART TWO','The struggle over Arrakis culminates in a direct challenge to imperial authority.',imperial,'The final movement brings the Great Houses, the Emperor and Paul’s Fremen forces into the same political confrontation. The outcome changes the balance of power but does not resolve every consequence.','Explicitly depicted in the final act of Dune: Part Two.','Dune: Part Two (2024)',['Paul Atreides','House Corrino','House Harkonnen','Arrakis'])
  ]},
  Codex: { kicker: 'REFERENCE & DISCOVERY', title: 'The Imperial Codex', description: 'Concepts, peoples, technologies and institutions that connect the films’ political and ecological systems.', entries: [
    make('Spice melange','SUBSTANCE','The resource that makes Arrakis central to imperial power.',harvester,'Melange is the economic and strategic reason control of Arrakis matters. The films connect it to heightened awareness and the functioning of interstellar civilisation. The archive treats its properties only as depicted or stated in the films.','Explicitly discussed and shown in both films, including spice harvesting and its effects.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','Spacing Guild','Fremen','Sandworms']),
    make('Fremen','PEOPLE','The people of Arrakis, adapted to life in the deep desert.',group,'The Fremen are a people with their own social structures, ecological knowledge and political goals. The films show that they are not a single-minded group: belief, strategy and the future of Arrakis are debated among them.','Their communities, practices and resistance are central to both films.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','Chani','Stilgar','Paul Atreides']),
    make('Sandworms','SPECIES','Vast desert creatures whose movement shapes life on Arrakis.',worm,'Sandworms are both an ecological force and a sacred presence in Fremen culture. Their movement makes conventional machinery dangerous in open desert and their relationship to spice is central to the planet’s ecology.','The films depict sandworm behaviour, harvesting danger and Fremen riding practices.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','Fremen','Spice melange']),
    make('Ornithopters','TECHNOLOGY','Aircraft with articulated wings used across the Imperium.',thopter,'Ornithopters are essential for travel and military operations in the desert. Their wing design and flight behaviour give the films a distinctive mechanical identity.','Multiple aircraft and flight sequences are shown in both films.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','House Atreides','House Harkonnen']),
    make('Bene Gesserit','SISTERHOOD','An influential order whose training and long-term plans shape events.',sisterhood,'The Bene Gesserit operate through discipline, political access, selective breeding and the manipulation of belief. The films reveal parts of their programme while leaving much of the organisation’s history outside the film-only scope.','Their training, Reverend Mother authority and involvement in the Fremen prophecy are shown or discussed in both films.','Dune (2021) · Dune: Part Two (2024)',['Lady Jessica','Paul Atreides','Fremen','House Corrino']),
    make('Sardaukar','IMPERIAL MILITARY','The Emperor’s elite military force.',sardaukar,'The Sardaukar represent the Emperor’s coercive power. Their deployment in the conflict over Arrakis exposes the supposedly neutral position of imperial authority.','Their identity and military role are shown in Dune (2021), with imperial conflict continuing in Part Two.','Dune (2021) · Dune: Part Two (2024)',['House Corrino','Emperor Shaddam IV','Arrakis'])
,
    make('Stillsuits','DESERT TECHNOLOGY','Specialised clothing that recycles the body’s moisture in the desert.',unpictured('STILLSUITS'),'Stillsuits are essential equipment for surviving Arrakis. The films show them as practical survival technology integrated into Fremen life, rather than as decorative costume. Their presence reflects how human behaviour and technology have adapted to the planet’s extreme conditions.','Shown repeatedly on Fremen and desert travellers in both films. The dossier limits technical claims to the function explained or demonstrated on screen.','Dune (2021) · Dune: Part Two (2024)',['Arrakis','Fremen','Spice melange']),
    make('The Voice','BENE GESSERIT TECHNIQUE','A vocal technique used to influence or compel another person.',unpictured('THE VOICE'),'The Voice is presented as a trained ability that allows a Bene Gesserit practitioner to modulate speech with unusual force. The films show it as a technique requiring control and attention to the target, not as unrestricted mind control.','Jessica demonstrates the technique in Dune (2021); its use is also part of the films’ portrayal of Bene Gesserit training.','Dune (2021) · Dune: Part Two (2024)',['Bene Gesserit','Lady Jessica','Reverend Mother Mohiam']),
    make('Gom Jabbar','BENE GESSERIT TEST','A poisoned needle used in the test administered to Paul.',unpictured('GOM JABBAR'),'The Gom Jabbar is associated with the Reverend Mother’s test of human self-control. The scene establishes the Bene Gesserit’s willingness to use extreme physical danger as a means of judging a subject. The archive treats the test’s stated purpose as film dialogue, not as a universal scientific definition of humanity.','Prominently shown during the opening test in Dune (2021).','Dune (2021)',['Paul Atreides','Reverend Mother Mohiam','Bene Gesserit']),
    make('Crysknife','FREMEN WEAPON','A distinctive blade associated with Fremen culture.',unpictured('CRYSKNIFE'),'The crysknife is presented as a culturally significant Fremen weapon. Its appearance in the films links personal combat to the traditions and material culture of Arrakis. This entry avoids importing additional rules or ritual details not explained on screen.','Shown in Fremen contexts and in the combat sequences of both films.','Dune (2021) · Dune: Part Two (2024)',['Fremen','Jamis','Chani','Arrakis'])
  ]}
}


type RelationshipKind = 'KINSHIP' | 'ALLEGIANCE' | 'AFFILIATION' | 'OPPOSITION' | 'ALLIANCE' | 'MENTORSHIP' | 'POLITICAL INFLUENCE' | 'MARRIAGE / POLITICAL PACT' | 'ASSOCIATION'
type Relationship = { name: string; kind: RelationshipKind; context: string }
const relationshipEdges: Record<string, Relationship[]> = {
  'Paul Atreides': [
    { name: 'Lady Jessica', kind: 'KINSHIP', context: 'Mother and son' }, { name: 'Duke Leto Atreides', kind: 'KINSHIP', context: 'Father and son' },
    { name: 'House Atreides', kind: 'ALLEGIANCE', context: 'Heir of the House' }, { name: 'Chani', kind: 'ALLIANCE', context: 'Personal bond and Fremen partnership' },
    { name: 'Stilgar', kind: 'MENTORSHIP', context: 'Guides Paul in Fremen life' }, { name: 'Fremen', kind: 'AFFILIATION', context: 'Joins the Fremen community' },
    { name: 'Feyd-Rautha Harkonnen', kind: 'OPPOSITION', context: 'Final political and personal adversary' }
  ],
  'Lady Jessica': [
    { name: 'Paul Atreides', kind: 'KINSHIP', context: 'Mother and son' }, { name: 'Duke Leto Atreides', kind: 'KINSHIP', context: 'Partner and father of Paul' },
    { name: 'House Atreides', kind: 'ALLEGIANCE', context: 'Member of the Atreides household' }, { name: 'Bene Gesserit', kind: 'AFFILIATION', context: 'Trained member of the Sisterhood' },
    { name: 'Fremen', kind: 'AFFILIATION', context: 'Becomes part of the Fremen community' }, { name: 'Reverend Mother Mohiam', kind: 'POLITICAL INFLUENCE', context: 'Bene Gesserit authority over Jessica' }
  ],
  'Duke Leto Atreides': [
    { name: 'Paul Atreides', kind: 'KINSHIP', context: 'Father and son' }, { name: 'Lady Jessica', kind: 'KINSHIP', context: 'Partner and mother of Paul' },
    { name: 'House Atreides', kind: 'ALLEGIANCE', context: 'Duke and head of the House' }, { name: 'House Harkonnen', kind: 'OPPOSITION', context: 'Rival House in the Arrakis conflict' },
    { name: 'Gurney Halleck', kind: 'ALLEGIANCE', context: 'Trusted Atreides officer' }, { name: 'Duncan Idaho', kind: 'ALLEGIANCE', context: 'Trusted Atreides swordmaster' }
  ],
  'Chani': [
    { name: 'Fremen', kind: 'AFFILIATION', context: 'Fremen fighter and community member' }, { name: 'Paul Atreides', kind: 'ALLIANCE', context: 'Personal bond complicated by political disagreement' },
    { name: 'Stilgar', kind: 'AFFILIATION', context: 'Fremen leader within her community' }, { name: 'Arrakis', kind: 'AFFILIATION', context: 'Native world and political homeland' }
  ],
  'Stilgar': [
    { name: 'Fremen', kind: 'ALLEGIANCE', context: 'Naib and community leader' }, { name: 'Paul Atreides', kind: 'MENTORSHIP', context: 'Guides Paul in Fremen customs and survival' },
    { name: 'Chani', kind: 'AFFILIATION', context: 'Fellow Fremen' }, { name: 'Arrakis', kind: 'AFFILIATION', context: 'Fremen homeland' }
  ],
  'Feyd-Rautha Harkonnen': [
    { name: 'Baron Vladimir Harkonnen', kind: 'KINSHIP', context: 'Nephew and designated successor' }, { name: 'House Harkonnen', kind: 'ALLEGIANCE', context: 'Harkonnen heir' },
    { name: 'Paul Atreides', kind: 'OPPOSITION', context: 'Confrontation at the imperial climax' }, { name: 'Emperor Shaddam IV', kind: 'POLITICAL INFLUENCE', context: 'Drawn into the succession and imperial struggle' }
  ],
  'Baron Vladimir Harkonnen': [
    { name: 'Feyd-Rautha Harkonnen', kind: 'KINSHIP', context: 'Uncle and intended successor' }, { name: 'House Harkonnen', kind: 'ALLEGIANCE', context: 'Baron and head of the House' },
    { name: 'House Atreides', kind: 'OPPOSITION', context: 'Architect of the attack on the Atreides' }, { name: 'Glossu Rabban', kind: 'KINSHIP', context: 'Uncle and nephew' }
  ],
  'Emperor Shaddam IV': [
    { name: 'Princess Irulan', kind: 'KINSHIP', context: 'Father and daughter' }, { name: 'House Corrino', kind: 'ALLEGIANCE', context: 'Emperor of the House' },
    { name: 'Sardaukar', kind: 'ALLEGIANCE', context: 'Commands the imperial military force' }, { name: 'House Atreides', kind: 'OPPOSITION', context: 'Secretly enables the attack on the House' },
    { name: 'Reverend Mother Mohiam', kind: 'POLITICAL INFLUENCE', context: 'Bene Gesserit access to the imperial court' }
  ],
  'Princess Irulan': [
    { name: 'Emperor Shaddam IV', kind: 'KINSHIP', context: 'Daughter of the Emperor' }, { name: 'House Corrino', kind: 'ALLEGIANCE', context: 'Imperial daughter' },
    { name: 'Paul Atreides', kind: 'MARRIAGE / POLITICAL PACT', context: 'Marriage proposed at the end of Part Two' }
  ],
  'Gurney Halleck': [
    { name: 'House Atreides', kind: 'ALLEGIANCE', context: 'Loyal Atreides warrior' }, { name: 'Duke Leto Atreides', kind: 'ALLEGIANCE', context: 'Serves the Duke' },
    { name: 'Paul Atreides', kind: 'MENTORSHIP', context: 'Weapons instructor and trusted ally' }
  ],
  'Duncan Idaho': [
    { name: 'House Atreides', kind: 'ALLEGIANCE', context: 'Atreides swordmaster' }, { name: 'Duke Leto Atreides', kind: 'ALLEGIANCE', context: 'Serves the Duke' },
    { name: 'Paul Atreides', kind: 'ALLIANCE', context: 'Trusted friend and protector' }, { name: 'Fremen', kind: 'ALLIANCE', context: 'Sent to establish contact with the Fremen' }
  ],
  'Reverend Mother Mohiam': [
    { name: 'Bene Gesserit', kind: 'AFFILIATION', context: 'Reverend Mother of the Sisterhood' }, { name: 'Emperor Shaddam IV', kind: 'POLITICAL INFLUENCE', context: 'Advises and pressures the imperial court' },
    { name: 'Lady Jessica', kind: 'POLITICAL INFLUENCE', context: 'Jessica’s former Bene Gesserit superior' }, { name: 'Paul Atreides', kind: 'OPPOSITION', context: 'Tests and later opposes Paul’s ascendancy' }
  ],
  'Liet-Kynes': [
    { name: 'Arrakis', kind: 'AFFILIATION', context: 'Imperial ecologist assigned to the planet' }, { name: 'Fremen', kind: 'AFFILIATION', context: 'Respected within Fremen society' },
    { name: 'House Atreides', kind: 'ALLIANCE', context: 'Assists the Atreides during the inspection' }
  ],
  'Glossu Rabban': [
    { name: 'House Harkonnen', kind: 'ALLEGIANCE', context: 'Harkonnen commander' }, { name: 'Baron Vladimir Harkonnen', kind: 'KINSHIP', context: 'Nephew of the Baron' },
    { name: 'Fremen', kind: 'OPPOSITION', context: 'Commands violent suppression on Arrakis' }
  ],
  'Jamis': [
    { name: 'Fremen', kind: 'AFFILIATION', context: 'Fremen fighter' }, { name: 'Paul Atreides', kind: 'OPPOSITION', context: 'Ritual duel after Paul enters the community' }
  ]
,
  'Thufir Hawat': [
    { name: 'House Atreides', kind: 'ALLEGIANCE', context: 'Mentat and senior adviser to the House' }, { name: 'Duke Leto Atreides', kind: 'ALLEGIANCE', context: 'Serves as the Duke’s strategic adviser' }, { name: 'Mentats', kind: 'AFFILIATION', context: 'Trained human analyst' }
  ],
  'Piter de Vries': [
    { name: 'House Harkonnen', kind: 'ALLEGIANCE', context: 'Serves the Baron as Mentat' }, { name: 'Baron Vladimir Harkonnen', kind: 'ALLEGIANCE', context: 'Strategic adviser and agent' }, { name: 'Mentats', kind: 'AFFILIATION', context: 'Trained human analyst' }, { name: 'Thufir Hawat', kind: 'OPPOSITION', context: 'Counterpart in the Atreides-Harkonnen conflict' }
  ],
  'Dr. Wellington Yueh': [
    { name: 'House Atreides', kind: 'ALLEGIANCE', context: 'Suk doctor trusted by the household' }, { name: 'Duke Leto Atreides', kind: 'ALLEGIANCE', context: 'Physician to the Duke and household' }, { name: 'House Harkonnen', kind: 'OPPOSITION', context: 'His coerced betrayal enables their attack' }
  ],
  'Shadout Mapes': [
    { name: 'Fremen', kind: 'AFFILIATION', context: 'Fremen woman living within the Arrakeen household' }, { name: 'Lady Jessica', kind: 'ASSOCIATION', context: 'Encounter shaped by Fremen prophecy and ritual' }
  ]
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
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false)
  const [globalQuery, setGlobalQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL RECORDS')
  const data = active ? archive[active] : null
  const globalMatches = globalQuery.trim().length > 0
    ? areas.flatMap(section => archive[section].entries
      .filter(item => (item.name + ' ' + item.type + ' ' + item.note + ' ' + item.detail + ' ' + item.evidence + ' ' + item.film + ' ' + item.related.join(' ')).toLowerCase().includes(globalQuery.toLowerCase()))
      .map(item => ({ section, item }))).slice(0, 8)
    : []
  const availableTypes = data ? ['ALL RECORDS', ...Array.from(new Set(data.entries.map(item => item.type))).sort()] : ['ALL RECORDS']
  const entries = data?.entries.filter(item => (typeFilter === 'ALL RECORDS' || item.type === typeFilter) && (item.name + ' ' + item.type + ' ' + item.note + ' ' + item.detail).toLowerCase().includes(query.toLowerCase())) ?? []
  const openRelated = (name: string) => {
    const all = areas.flatMap(section => archive[section].entries.map(entry => ({ section, entry })))
    const exact = all.find(({entry}) => entry.name.toLowerCase() === name.toLowerCase())
    const partial = all.find(({entry}) => entry.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(entry.name.toLowerCase()))
    const match = exact ?? partial
    if (match) {
      setActive(match.section); setQuery(''); setTypeFilter('ALL RECORDS'); setSelected(match.entry)
      return
    }
    setGlobalSearchOpen(true); setGlobalQuery(name)
  }
  const relationships = selected ? (relationshipEdges[selected.name] ?? selected.related.map(name => ({ name, kind: 'ASSOCIATION' as RelationshipKind, context: 'Editorial association; a more specific relationship is not established here' }))) : []
  return <main className="site-shell">
    <div className="scene" aria-hidden="true">{!webglFailed && <Canvas camera={{ position: [0, 3.5, 17], fov: 48 }} dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'low-power' }} onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', () => setWebglFailed(true))}><Scene /></Canvas>}{webglFailed && <div className="fallback-landscape" />}</div>
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <button className="wordmark" onClick={() => { setActive(null); setSelected(null); setQuery('') }}><span className="sigil">✳</span><span>IMPERIUM <i>ARCHIVE</i></span></button>
      <nav className="desktop-nav" aria-label="Archive sections">{areas.map(item => <button className={active === item ? 'nav-active' : ''} key={item} onClick={() => { setActive(item); setSelected(null); setQuery(''); setTypeFilter('ALL RECORDS'); setGlobalSearchOpen(false) }}>{item}</button>)}</nav>
      <div className="header-actions">
        <button className={globalSearchOpen ? 'global-search-trigger is-open' : 'global-search-trigger'} aria-label="Search the entire archive" aria-expanded={globalSearchOpen} onClick={() => { setGlobalSearchOpen(value => !value); setGlobalQuery('') }}>⌕ <span>SEARCH</span></button>
        <span className="sound-toggle"><span className="sound-dot" /> SOUND SYSTEM IN DEVELOPMENT</span>
      </div>
      {globalSearchOpen && <div className="global-search-panel">
        <label htmlFor="global-archive-search">SEARCH THE ENTIRE ARCHIVE</label>
        <input id="global-archive-search" autoFocus value={globalQuery} onChange={event => setGlobalQuery(event.target.value)} placeholder="Character, planet, faction, concept..." />
        {globalQuery.trim() && <div className="global-search-results">
          {globalMatches.map(({section,item}) => <button key={section + item.name} onClick={() => { setActive(section); setSelected(item); setQuery(''); setGlobalSearchOpen(false); setGlobalQuery('') }}><span>{section.toUpperCase()}</span><strong>{item.name}</strong><small>{item.type}</small></button>)}
          {globalMatches.length === 0 && <p>No matching records. Try a broader term.</p>}
        </div>}
      </div>}
    </header>
    {!active ? <section className="hero" id="home">
      <div className="hero-kicker"><span /> A FILM-CANON ENCYCLOPAEDIA <span /></div><p className="eyebrow">THE KNOWN UNIVERSE · FILM CONTINUITY</p><h1>THE IMPERIUM<br /><em>ARCHIVE</em></h1><p className="hero-subtitle">A CHRONICLE OF THE KNOWN UNIVERSE</p><div className="hero-rule"><span /></div><p className="hero-copy">History is written in the sands of Arrakis.<br />Every truth has a price. Every legend, a source.</p><button className="enter-button" onClick={() => setActive('Universe')}><span>ENTER THE ARCHIVE</span><b>↗</b></button><p className="intro-note">DUNE (2021) · DUNE: PART TWO (2024)</p>
    </section> : <section key={active} className="archive-panel visible">
      {selected ? <article className="dossier">
        <button className="back-button" onClick={() => setSelected(null)}>← BACK TO {active.toUpperCase()}</button>
        <div className="dossier-heading"><p className="eyebrow">{selected.type} · FILM CANON</p><h2>{selected.name}</h2><p>{selected.note}</p></div>
        <div className="dossier-image"><img src={selected.image} alt={selected.imageAlt} /><span>{selected.film}</span></div>
        <div className="dossier-copy"><h3>Overview</h3><p>{selected.detail}</p><h3>Evidence & scope</h3><p>{selected.evidence}</p><h3>Film appearances</h3><p>{selected.film}</p><h3>Connected records</h3>
        <p className="relationship-explainer">Connections are typed to distinguish kinship, allegiance, affiliation, opposition and influence. Records without a sufficiently specific typed edge remain labelled as associations. Context notes describe the film-supported basis; ambiguous or indirect links are not presented as proven family or command relationships.</p>
        <div className="relationship-network typed-network" aria-label={`Typed relationships for ${selected.name}`}>
          <div className="network-core"><span>FOCUS RECORD</span><strong>{selected.name}</strong></div>
          <div className="network-branches">{relationships.map((edge,index) => <button className="network-node typed-node" key={edge.name + edge.kind} onClick={() => openRelated(edge.name)}><span className="network-node-index">{String(index+1).padStart(2,'0')}</span><span className="network-edge-kind">{edge.kind}</span><strong>{edge.name}</strong><small>{edge.context}</small><span className="network-open">OPEN DOSSIER ↗</span></button>)}</div>
        </div>{selected.source && <a className="image-credit" href={selected.source} target="_blank" rel="noreferrer">{selected.sourceLabel} ↗</a>} {!selected.source && <p className="image-credit">{selected.sourceLabel}</p>}</div>
      </article> : <>
        <div className="panel-heading"><p className="eyebrow">{data?.kicker}</p><h2>{data?.title}</h2><p>{data?.description}</p></div>
        <div className="archive-tools"><button className="back-button" onClick={() => { setActive(null); setQuery(''); setTypeFilter('ALL RECORDS') }}>← RETURN TO ARRIVAL</button><input aria-label="Search this section" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search this section..." /></div>
        <div className="type-filters" aria-label="Filter records by type">{availableTypes.map(type => <button key={type} className={typeFilter === type ? 'type-filter active' : 'type-filter'} onClick={() => setTypeFilter(type)}>{type === 'ALL RECORDS' ? type : type}</button>)}</div>
        {active === 'Chronology' && <p className="timeline-note">SEQUENCE OF EVENTS · NARRATIVE ORDER, NOT CALENDAR DATES</p>}<div className={active === 'Chronology' ? 'entry-grid timeline-grid' : 'entry-grid'}>{entries.map((entry, i) => <button className="entry-card image-card" key={entry.name} onClick={() => setSelected(entry)><img src={entry.image} alt={entry.imageAlt} loading="lazy" /><span className="entry-index">{String(i + 1).padStart(2, '0')} / {active?.toUpperCase()}</span><span className="entry-type">{entry.type}</span><h3>{entry.name}</h3><p>{entry.note}</p><span className="entry-status">OPEN DOSSIER ↗</span></button>)}</div>
        {entries.length === 0 && <p className="empty-state">No entries match that search.</p>}
        <p className="panel-note">FILM CONTINUITY ONLY · THIRD-PARTY FILM IMAGERY · RIGHTS REMAIN WITH RESPECTIVE OWNERS</p>
      </>}
    </section>}
    <footer className="bottom-bar"><div><span className="status-mark" /> ARCHIVE STATUS: <b>CONTENT EXPANSION</b></div><div className="coordinates">ARRAKIS <span>·</span> THE IMPERIUM</div><div className="edition">FILM CONTINUITY <span>—</span> VOL. I</div></footer>
  </main>
}
