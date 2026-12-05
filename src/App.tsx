import { useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { imageAssets, archiveGraphic } from './data/imageAssets'
import { filmLocations } from './data/filmLocations'
import { planetDossiers } from './data/planetDossiers'
import { extendedDossiers } from './data/extendedDossiers'
import { characterDossiers } from './data/characterDossiers'

type Area = 'Universe' | 'Imperium' | 'Houses' | 'Characters' | 'Chronology' | 'Codex'
type Entry = { name: string; type: string; note: string; image: string; imageAlt: string; source: string; sourceLabel: string; detail: string; evidence: string; film: string; related: string[] }
type PlanetIntel = { environment: string; imperialRole: string; strategicValue: string; filmEvidence: string; evidenceLimit: string }
const planetIntel: Record<string, PlanetIntel> = {
  Arrakis: { environment: 'Arid desert world; open dunes, rocky formations, settlements and deep-desert regions shape survival.', imperialRole: 'A fief whose control is transferred from House Harkonnen to House Atreides by imperial decree.', strategicValue: 'The only source of melange shown in the films; spice extraction and the Fremen struggle make the planet the centre of imperial conflict.', filmEvidence: 'Both films depict spice harvesting, sandstorms, Fremen communities, sandworms and competing military control.', evidenceLimit: 'The films establish major ecological and political features, but do not provide a complete planetary map or quantified climate data.' },
  Caladan: { environment: 'Oceanic landscapes, rain and green terrain establish a sharp visual contrast with Arrakis.', imperialRole: 'Ancestral home of House Atreides before the transfer to Arrakis.', strategicValue: 'Its importance in the films is dynastic and emotional: it represents the Atreides home the family leaves behind.', filmEvidence: 'Seen in the opening movement of Dune (2021), including the Atreides departure.', evidenceLimit: 'The released films do not offer a detailed account of Caladan’s government, economy or wider geography.' },
  'Giedi Prime': { environment: 'Severe industrial imagery and the black-sun arena; the arena is rendered in stark monochrome/infrared-like cinematography.', imperialRole: 'Homeworld of House Harkonnen and the setting for the family’s arena spectacle.', strategicValue: 'Its scenes establish Harkonnen culture and succession politics more clearly than its economic or ecological systems.', filmEvidence: 'Dune: Part Two depicts the arena sequence and Harkonnen leadership on Giedi Prime.', evidenceLimit: 'Do not infer the entire planet’s climate, population or industrial geography from the arena and palace imagery alone.' },
  Kaitain: { environment: 'Not sufficiently depicted to establish a film-grounded environmental profile.', imperialRole: 'Named in the wider imperial geography; the films provide little direct planetary detail.', strategicValue: 'Its dossier currently serves as a reference point for imperial geography, not a developed location profile.', filmEvidence: 'The released films do not provide a detailed on-screen planetary sequence or geographical exposition.', evidenceLimit: 'A richer profile would require evidence beyond the two-film scope; book-only descriptions are intentionally excluded.' },
  'Salusa Secundus': { environment: 'The films do not establish a detailed environmental or geographical profile.', imperialRole: 'Associated in the films with the Emperor’s Sardaukar military power.', strategicValue: 'Its significance in the current film record is military and imperial rather than ecological.', filmEvidence: 'Dune (2021) depicts Sardaukar preparation and establishes their role as the Emperor’s force.', evidenceLimit: 'The films do not provide enough detail to map the planet or describe its broader history and society.' }
}
const areas: Area[] = ['Universe', 'Imperium', 'Houses', 'Characters', 'Chronology', 'Codex']
const { shaiHulud: worm, ornithopter: thopter, spiceHarvester: harvester, paulSandworm: group, duel, paulChani: couple, caladan, giediPrime: giedi, emperor: imperial, sardaukar, beneGesserit: sisterhood, houseAtreides: atreides, duncan, rabban, jamis, paul, jessica, leto, chani, stilgar, feydRautha: feyd, baron, gurney, irulan, liet } = imageAssets
const unpictured = (label: string) => archiveGraphic(label)


const make = (name: string, type: string, note: string, image: string, detail: string, evidence: string, film: string, related: string[], source = image.includes('/archive-graphics/') ? '' : image === paul ? 'https://www.pinterest.com/pin/personajes--47358233574512907/' : image === jessica ? 'https://www.noobz.ro/2025/03/03/scena-bene-gesserit-rebecca-ferguson-si-a-dorit-cu-disperare-in-dune-prima-parte/' : image === leto ? 'https://www.fotogramas.es/noticias-cine/a38026266/dune-oscar-isaac-desnudo-integral/' : image === chani ? 'https://www.inverse.com/entertainment/dune-2-chani-change-religion-writer-jon-spaihts' : image === stilgar ? 'https://elcomercio.pe/mag/fama/dune-parte-2-tiene-escenas-post-creditos-duna-2-pelicula-post-credits-scene-nnda-nnlt-noticia/' : image === feyd ? 'https://www.digitalspy.com/movies/a60327802/caught-stealing-austin-butler-darren-aronofsky/' : image === baron ? 'https://www.inverse.com/entertainment/abolish-the-fat-villain-trope' : image === gurney ? 'https://nerdbot.com/2021/10/25/spoiling-dune-the-one-thing-gurney-halleck-doesnt-do/' : image === irulan ? 'https://www.vogue.co.uk/article/dune-part-two-costumes-jacqueline-west-interview' : image === liet ? 'https://wall.alphacoders.com/big.php?i=1159308' : image === sisterhood ? 'https://thefilmexperience.net/blog/2022/3/22/oscar-volley-best-costume-design-makeup-hairstyling.html' : image === atreides ? 'https://www.vanityfair.com/hollywood/2020/04/dune-first-look-timothee-chalamet-zendaya' : image === duncan ? 'https://www.inverse.com/entertainment/dune-star-wars-jason-momoa-spoilers' : image === rabban ? 'https://www.kino.de/film/dune-2021/news/dune-darum-ist-mcu-star-dave-bautista-so-stolz-auf-die-sci-fi-verfilmung/' : image === jamis ? 'https://www.filmstarts.de/personen/196990/bilder/detail/?cmediafile=21855093' : image === worm ? 'https://www.3djuegos.com/tv-series/noticias/shai-hulud-gran-protagoniza-sombra-saga-dune-sigue-siendo-autentico-misterio-para-muchos-fans' : image === thopter ? 'https://www.inverse.com/entertainment/dune-blu-ray-special-features-sandworms' : image === harvester ? 'https://hd-report.com/2022/01/13/dune-2021-4k-blu-ray-vs-streaming-4k-video-comparison/' : image === group ? 'https://sffgazette.com/sci_fi/dune/dune-part-two---paul-atreides-rides-a-massive-sandworm-in-stunning-extended-clip-a7687' : image === duel ? 'https://www.imdb.com/title/tt15239678/mediaviewer/rm2403615233/' : image === couple ? 'https://www.unian.net/lite/kino/dyuna-2-oglyad-drugoji-chastini-naukovo-nantastichnogo-shedevru-deni-vilneva-recenziya-na-film-12558033.html' : image === caladan ? 'https://www.truenorth.is/showcase/dune' : image === giedi ? 'https://www.kpbs.org/news/arts-culture/2024/03/08/dune-cinematographer-greig-fraser-sheds-light-on-his-craft' : image === imperial ? 'https://www.sciencefictionclassics.com/who-was-padishah-emperor-shaddam-iv/' : image === sardaukar ? 'https://www.space.com/dune-movie-review' : image === sisterhood ? 'https://www.patheos.com/blogs/occulturalcontext/2024/04/occulture-of-dune-part-one/' : 'https://www.esquire.com/entertainment/movies/a38023702/dune-movie-2021-review/') : Entry => ({
  name, type, note, image, imageAlt: image.includes('/archive-graphics/') ? `${name} — archival graphic; no direct film visual verified` : `${name} — subject-matched visual reference from Denis Villeneuve's Dune films`, source, sourceLabel: image.includes('/archive-graphics/') ? 'ARCHIVE GRAPHIC · NOT A FILM STILL' : 'IMAGE SOURCE',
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
    make('Fremen Resistance','PEOPLE & POLITICAL MOVEMENT','The organised struggle of Arrakis’s indigenous people against outside rule.',group,'Fremen resistance is not a uniform movement with one uncontested strategy. Part Two makes visible the debate between those who embrace prophetic leadership and those who prioritise autonomy and material liberation. This distinction is essential to understanding Chani’s perspective and Stilgar’s choices.','Depicted through Fremen communities, raids, debates and the escalation of conflict across both films.','Dune (2021) · Dune: Part Two (2024)',['Fremen','Chani','Stilgar','Paul Atreides','Arrakis']),
    make('Landsraad','GREAT HOUSE ASSEMBLY','The wider political assembly associated with the Great Houses.',unpictured('LANDSRAAD'),'The Landsraad belongs to the wider political architecture of the Dune universe. The films imply a balance among powerful Houses but do not show a formal session or explain the assembly’s procedures. Its fuller institutional description is book context, not direct film exposition.','Referenced political context; no full Landsraad assembly is depicted in the two released films.','Dune (2021) · Dune: Part Two (2024)',['House Atreides','House Harkonnen','House Corrino','Emperor Shaddam IV']),
    make('Fedaykin','FREMEN FIGHTING FORCE','A named elite Fremen fighting group, more fully defined in the novel.',unpictured('FEDAYKIN'),'The films depict organised Fremen fighters and coordinated resistance. The specific institutional meaning of Fedaykin is more clearly developed in the novel, so not every fighter shown on screen is labelled as one.','Fremen military activity is shown in Part Two; the fuller Fedaykin identity is book-derived.','Dune: Part Two (2024)',['Fremen','Paul Atreides','Chani','Stilgar']),
    make('Imperial Court','IMPERIAL GOVERNMENT','The Emperor’s household and political centre of rule.',imperial,'The court brings together the Emperor, Irulan, Mohiam and the machinery of imperial decision-making. The films show its ceremonial and political functions but do not provide a complete constitutional structure.','Shown through the Caladan delegation, imperial audiences and the final confrontation on Arrakis.','Dune (2021) · Dune: Part Two (2024)',['House Corrino','Emperor Shaddam IV','Princess Irulan','Reverend Mother Mohiam'])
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
    make('Shadout Mapes','FREMEN HOUSEKEEPER','A Fremen woman serving within the Atreides residence on Arrakis.',unpictured('SHADOUT MAPES'),'Mapes is an early point of contact between the Atreides household and Fremen culture. Her encounter with Jessica is shaped by ritual, coded language and the expectations attached to the prophecy. The scene demonstrates how political and religious meanings are already present in ordinary interactions on Arrakis.','Appears in Dune (2021) during Jessica’s encounter with the household’s Fremen staff.','Dune (2021)',['Lady Jessica','Fremen','Arrakis','Bene Gesserit']),
    make('Lady Margot Fenring','BENE GESSERIT','A Bene Gesserit operative who approaches Feyd-Rautha.',unpictured('LADY MARGOT FENRING'),'Lady Margot’s encounter with Feyd-Rautha reveals that the sisterhood is assessing and influencing more than one dynastic line. Her mission is presented briefly, so the archive avoids inventing its full outcome.','Appears in Dune: Part Two (2024) on Giedi Prime.','Dune: Part Two (2024)',['Bene Gesserit','Feyd-Rautha Harkonnen','Baron Vladimir Harkonnen']),
    make('Shishakli','FREMEN FIGHTER','A member of the northern Fremen resistance.',unpictured('SHISHAKLI'),'Shishakli is a named Fremen fighter in Paul’s circle. Her death during the Harkonnen campaign gives the resistance a personal cost beyond its political leaders.','Appears in Dune: Part Two (2024).','Dune: Part Two (2024)',['Chani','Paul Atreides','Fremen Resistance','Arrakis']),
    make('Reverend Mother Ramallo','FREMEN REVEREND MOTHER','A spiritual authority among the southern Fremen.',unpictured('REVEREND MOTHER RAMALLO'),'Ramallo presides over the Water of Life ritual before Jessica assumes the Reverend Mother role. Her limited screen time is important to the religious transition in the southern sietch.','Appears in Dune: Part Two (2024) during the Water of Life sequence.','Dune: Part Two (2024)',['Lady Jessica','Fremen','Water of Life','Bene Gesserit']),
    make('Lieutenant Lanville','ATREIDES OFFICER','An officer serving under Gurney Halleck.',unpictured('LIEUTENANT LANVILLE'),'Lanville appears among the surviving Atreides-aligned fighters associated with Gurney. The film identifies his place in this remnant but supplies little personal background.','Appears in Dune: Part Two (2024).','Dune: Part Two (2024)',['Gurney Halleck','House Atreides','Fremen Resistance']),
    make('Herald of the Change','IMPERIAL OFFICIAL','The ceremonial messenger who announces the Arrakis transfer.',unpictured('HERALD OF THE CHANGE'),'The Herald delivers the Emperor’s formal decree to House Atreides on Caladan. His ceremonial role contrasts with the covert political purpose behind the transfer.','Appears in Dune (2021) during the imperial delegation on Caladan.','Dune (2021)',['Duke Leto Atreides','House Atreides','House Corrino','Emperor Shaddam IV'])
  ]},
  Chronology: { kicker: 'EVENTS & CONSEQUENCES', title: 'A chronology of change', description: 'A sequence of events depicted or explicitly referenced in the two films. No invented calendar dates are assigned.', entries: [
    make('The Atreides receive Arrakis','DUNE (2021)','The Emperor transfers stewardship of the spice planet to House Atreides.',atreides,'The transfer is presented as an honour, but Leto recognises the danger of inheriting a volatile fief after the Harkonnens. The political context makes the appointment suspicious from the outset.','Explicitly depicted in the opening act of Dune (2021).','Dune (2021)',['House Atreides','House Harkonnen','Arrakis']),
    make('The Atreides arrive on Arrakis','DUNE (2021)','The household takes possession of Arrakeen and begins its new rule.',thopter,'The arrival sequence contrasts the Atreides’ ceremonial presence with the scale and hostility of the desert environment. The film introduces Arrakis as both political territory and living ecosystem.','Explicitly depicted in Dune (2021).','Dune (2021)',['Arrakis','House Atreides','Duke Leto']),
    make('The fall of House Atreides','DUNE (2021)','The Harkonnen assault destroys the Atreides position on Arrakis.',unpictured('FALL OF HOUSE ATREIDES'),'The attack exposes the limits of Leto’s political strategy and the Emperor’s role in the balance of power. Paul and Jessica survive, setting the story on a new path.','Explicitly depicted in Dune (2021).','Dune (2021)',['House Atreides','House Harkonnen','Paul Atreides','Lady Jessica']),
    make('Paul and Jessica join the Fremen','DUNE (2021)','The survivors enter Fremen society after crossing the desert.',unpictured('FIRST FREMEN CONTACT'),'Survival becomes dependent on learning the customs and discipline of the people who know Arrakis best. The meeting also introduces competing expectations about Paul’s identity.','Explicitly depicted in the final movement of Dune (2021).','Dune (2021)',['Fremen','Paul Atreides','Lady Jessica','Chani']),
    make('Paul rises within the Fremen struggle','DUNE: PART TWO','Paul’s place among the Fremen changes as conflict escalates.',couple,'Part Two follows Paul’s increasing influence while showing disagreement among the Fremen about prophecy, strategy and the future of their people.','Explicitly depicted across Dune: Part Two.','Dune: Part Two (2024)',['Paul Atreides','Chani','Stilgar','Fremen']),
    make('The conflict reaches the Imperial centre','DUNE: PART TWO','The struggle over Arrakis culminates in a direct challenge to imperial authority.',imperial,'The final movement brings the Great Houses, the Emperor and Paul’s Fremen forces into the same political confrontation. The outcome changes the balance of power but does not resolve every consequence.','Explicitly depicted in the final act of Dune: Part Two.','Dune: Part Two (2024)',['Paul Atreides','House Corrino','House Harkonnen','Arrakis']),
    make('The Imperial inspection of Arrakis','DUNE (2021)','The new rulers inspect spice operations and confront the dangers of extraction.',harvester,'The inspection reveals the operational risks of harvesting spice and the pressure placed on the Atreides to maintain production. It also brings the ecological and political dimensions of Arrakis into the same scene.','Depicted during the spice-field inspection in Dune (2021).','Dune (2021)',['Duke Leto Atreides','Paul Atreides','Spice Harvester','Sandworms','Arrakis']),
    make('Paul faces Jamis','DUNE (2021)','Paul’s entry into the Fremen community is sealed through a ritual duel.',duel,'The duel makes the consequences of joining the Fremen immediate and personal. Paul must navigate a custom whose meaning is not reducible to a simple test of strength; the scene marks a transition from outsider to participant.','Depicted in the final movement of Dune (2021).','Dune (2021)',['Paul Atreides','Jamis','Chani','Stilgar','Fremen']),
    make('Jessica drinks the Water of Life','DUNE: PART TWO','Jessica undergoes a dangerous Fremen rite and becomes Reverend Mother.',unpictured('WATER OF LIFE RITE'),'The rite changes Jessica’s position within the southern Fremen community and intensifies the film’s exploration of memory, belief and political influence. The chronology records what the film depicts without treating every vision or interpretation as objective fact.','Depicted in Dune: Part Two (2024).','Dune: Part Two (2024)',['Lady Jessica','Water of Life','Fremen','Bene Gesserit']),
    make('Paul rides a sandworm','DUNE: PART TWO','Paul demonstrates that he can ride a sandworm, a major Fremen milestone.',group,'The sequence marks a turning point in Paul’s relationship with the Fremen and his public standing. It is both a practical demonstration of desert skill and a moment that acquires political and religious meaning among witnesses.','Depicted in Dune: Part Two (2024).','Dune: Part Two (2024)',['Paul Atreides','Sandworms','Fremen','Stilgar','Arrakis']),
    make('The Emperor arrives on Arrakis','DUNE: PART TWO','The imperial court comes directly into the conflict on Arrakis.',imperial,'The Emperor’s arrival brings the political centre into the territory whose control has destabilised the Imperium. The confrontation reveals that the conflict can no longer be contained through distant orders and proxies.','Depicted in the final act of Dune: Part Two (2024).','Dune: Part Two (2024)',['Emperor Shaddam IV','Princess Irulan','Paul Atreides','House Corrino','Arrakis'])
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
    make('Crysknife','FREMEN WEAPON','A distinctive blade associated with Fremen culture.',unpictured('CRYSKNIFE'),'The crysknife is presented as a culturally significant Fremen weapon. Its appearance in the films links personal combat to the traditions and material culture of Arrakis. This entry avoids importing additional rules or ritual details not explained on screen.','Shown in Fremen contexts and in the combat sequences of both films.','Dune (2021) · Dune: Part Two (2024)',['Fremen','Jamis','Chani','Arrakis']),
    make('Shield Technology','DEFENSIVE TECHNOLOGY','Personal shields appear in combat and shape the films’ fighting styles.',unpictured('SHIELD TECHNOLOGY'),'Personal shields are visible in the films as defensive fields that alter the pace and technique of close combat. The films establish their presence and practical effect, but do not provide a complete technical manual.','Shown during training and combat in Dune (2021) and Dune: Part Two (2024).','Dune (2021) · Dune: Part Two (2024)',['House Atreides','House Harkonnen','Paul Atreides']),
    make('Lasgun','DIRECTED-ENERGY WEAPON','A weapon used by imperial forces and the Great Houses.',unpictured('LASGUN'),'Lasguns are depicted as powerful ranged weapons. Their use in the films is constrained by the presence of shield technology, with the interaction treated here only at the level explicitly shown or explained.','Visible in the films’ military sequences; the archive avoids extending the weapon’s rules beyond film evidence.','Dune (2021) · Dune: Part Two (2024)',['Shield Technology','Sardaukar','House Harkonnen']),
    make('Thumper','DESERT SIGNAL DEVICE','A device used to attract a sandworm by rhythmic vibration.',unpictured('THUMPER'),'The thumper is a practical desert tool: its repeated striking sound and vibration draw a sandworm toward a chosen location. It is part of the Fremen knowledge of moving through worm territory.','Shown and used in the desert sequences of both films.','Dune (2021) · Dune: Part Two (2024)',['Sandworms','Fremen','Arrakis']),
    make('Water of Life','FREMEN RITUAL SUBSTANCE','A substance associated with a dangerous Fremen rite.',unpictured('WATER OF LIFE'),'Part Two depicts the Water of Life as a substance central to a Fremen ritual and to Jessica’s transformation in the southern community. Its effects are presented through the film’s events and imagery; this entry does not import additional book-only chemistry or ritual rules.','Explicitly depicted and discussed in Dune: Part Two (2024).','Dune: Part Two (2024)',['Fremen','Lady Jessica','Bene Gesserit','Arrakis']),
    make('Spice Harvester','INDUSTRIAL MACHINERY','Large machinery used to extract spice from the desert.',harvester,'The harvester embodies the industrial scale of spice extraction. Its operation depends on aircraft support and rapid evacuation when a worm approaches, exposing the tension between resource production and Arrakis’s ecology.','Shown during the spice-harvesting sequence in Dune (2021).','Dune (2021)',['Spice melange','Arrakis','Sandworms','House Harkonnen']),
    make('Carryall','AERIAL TRANSPORT','An aircraft used to move heavy equipment in the desert.',unpictured('CARRYALL'),'Carryalls support the movement and recovery of large industrial equipment, including spice harvesters. The films establish their role through the harvesting operation rather than through a detailed technical explanation.','Shown in the spice-harvesting sequence in Dune (2021).','Dune (2021)',['Spice Harvester','Arrakis','Spice melange'])
  ]}
}


type RelationshipKind = 'KINSHIP' | 'SUCCESSION' | 'ALLEGIANCE' | 'AFFILIATION' | 'OPPOSITION' | 'ALLIANCE' | 'MENTORSHIP' | 'POLITICAL INFLUENCE' | 'MARRIAGE / POLITICAL PACT' | 'ASSOCIATION'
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
  ],
  'Lady Margot Fenring': [
    { name: 'Bene Gesserit', kind: 'AFFILIATION', context: 'Sisterhood operative' }, { name: 'Feyd-Rautha Harkonnen', kind: 'POLITICAL INFLUENCE', context: 'Assesses and influences him on Giedi Prime' }, { name: 'Baron Vladimir Harkonnen', kind: 'ASSOCIATION', context: 'Operates within the Harkonnen court' }
  ],
  'Shishakli': [
    { name: 'Fremen', kind: 'AFFILIATION', context: 'Northern Fremen resistance fighter' }, { name: 'Chani', kind: 'ALLIANCE', context: 'Fellow fighter in the northern resistance' }, { name: 'Paul Atreides', kind: 'ASSOCIATION', context: 'Fights within the resistance around him' }, { name: 'Glossu Rabban', kind: 'OPPOSITION', context: 'Killed during Harkonnen operations against the Fremen' }
  ],
  'Reverend Mother Ramallo': [
    { name: 'Fremen', kind: 'AFFILIATION', context: 'Spiritual authority among the southern Fremen' }, { name: 'Lady Jessica', kind: 'SUCCESSION', context: 'Jessica assumes the Reverend Mother role after the Water of Life ritual' }, { name: 'Water of Life', kind: 'ASSOCIATION', context: 'Presides over the ritual central to her final appearance' }
  ],
  'Lieutenant Lanville': [
    { name: 'Gurney Halleck', kind: 'ALLEGIANCE', context: 'Serves among Gurney’s surviving Atreides fighters' }, { name: 'House Atreides', kind: 'ALLEGIANCE', context: 'Atreides officer and surviving loyalist' }
  ],
  'Herald of the Change': [
    { name: 'House Corrino', kind: 'ALLEGIANCE', context: 'Delivers the Emperor’s formal decree' }, { name: 'Duke Leto Atreides', kind: 'ASSOCIATION', context: 'Announces the transfer of Arrakis to House Atreides' }, { name: 'House Atreides', kind: 'ASSOCIATION', context: 'Recipient of the imperial proclamation' }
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

const arrakisRegions = [
 {id:'arrakis-arrakeen',name:'Arrakeen',kind:'Imperial city',position:[0.12,0.34,0.93] as [number,number,number],note:'The principal urban and political centre shown on Arrakis.'},
 {id:'arrakis-sietch-tabr',name:'Sietch Tabr',kind:'Fremen settlement',position:[-0.72,0.12,0.68] as [number,number,number],note:'A northern Fremen community central to Paul’s early integration.'},
 {id:'arrakis-deep-desert',name:'Deep desert',kind:'Desert region',position:[0.76,-0.18,0.62] as [number,number,number],note:'The open desert where survival depends on Fremen knowledge and discipline.'},
 {id:'arrakis-spice-fields',name:'Spice fields',kind:'Extraction zone',position:[0.42,0.58,0.62] as [number,number,number],note:'Spice harvesting zones and the machinery used to extract melange.'},
 {id:'arrakis-rock-formations',name:'Rock formations',kind:'Terrain feature',position:[-0.42,-0.52,0.74] as [number,number,number],note:'Rocky terrain and sheltered routes associated with Fremen movement.'}
]
function ArrakisMarker({position,active,onSelect}:{position:[number,number,number];active:boolean;onSelect:()=>void}) {
 const point=useMemo(()=>new THREE.Vector3(...position).normalize().multiplyScalar(2.035),[position])
 return <mesh position={point} onClick={event=>{event.stopPropagation();onSelect()}}><sphereGeometry args={[active?0.085:0.055,16,16]}/><meshStandardMaterial color={active?'#fff0c5':'#d29a5c'} emissive={active?'#e7a85d':'#75431f'} emissiveIntensity={active?2.4:0.8}/></mesh>
}
function ArrakisGlobe({selectedRegion,onSelect}:{selectedRegion:string;onSelect:(id:string)=>void}) {
 const geometry=useMemo(()=>{
  const g=new THREE.SphereGeometry(2,192,128),p=g.attributes.position,colors:number[]=[]
  const dune=new THREE.Color('#d7ad78'),sunlit=new THREE.Color('#edc995'),sand=new THREE.Color('#aa794c'),shadow=new THREE.Color('#513b2c')
  for(let i=0;i<p.count;i++){
   const nx=p.getX(i)/2,ny=p.getY(i)/2,nz=p.getZ(i)/2
   const broad=Math.sin(nx*8.5+nz*3.4+Math.sin(nz*4.1)*.9)*Math.cos(ny*7.2-nz*2.8)
   const cross=Math.sin((nx+nz*.38)*18+Math.sin(ny*4)*1.4)*.22
   const fine=Math.sin(nx*37+nz*23+ny*9)*.055+Math.cos(nz*44-ny*31)*.035
   const ridge=Math.pow(Math.max(0,Math.sin((nx-nz*.42)*12+Math.sin(ny*5)*.7)),3)*.22
   const height=broad*.021+cross*.012+fine*.004+ridge*.014
   const normal=new THREE.Vector3(nx,ny,nz).normalize()
   const radius=2+height
   p.setXYZ(i,normal.x*radius,normal.y*radius,normal.z*radius)
   const tone=broad*.58+cross+fine+ridge
   let color=tone>.48?dune.clone().lerp(sunlit,Math.min(.8,(tone-.48)*1.5)):sand.clone().lerp(shadow,Math.min(.88,Math.max(0,-tone)*.92))
   const latitude=1-Math.abs(ny)
   color.lerp(dune,Math.max(0,Math.sin(latitude*25+nx*5)*.045))
   colors.push(color.r,color.g,color.b)
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g
 },[])
 return <>
  <mesh geometry={geometry} castShadow receiveShadow><meshStandardMaterial vertexColors roughness={1} metalness={0}/></mesh>
  <mesh scale={1.035}><sphereGeometry args={[2,96,72]}/><meshBasicMaterial color="#dcae77" transparent opacity={.065} side={THREE.BackSide} depthWrite={false}/></mesh>
  <mesh scale={1.075}><sphereGeometry args={[2,96,72]}/><meshBasicMaterial color="#e4bd8c" transparent opacity={.035} side={THREE.BackSide} depthWrite={false}/></mesh>
  {arrakisRegions.map(region=><ArrakisMarker key={region.id} position={region.position} active={selectedRegion===region.id} onSelect={()=>onSelect(region.id)}/>)}
  <ambientLight intensity={.52}/><directionalLight position={[-4,5,5]} intensity={3.8} color="#ffe0b0"/><pointLight position={[4,-2,-4]} intensity={16} distance={16} color="#c27b3e"/>
  <Sparkles count={110} scale={[4.5,4.5,4.5]} size={1.25} speed={.18} opacity={.32} color="#e8c18d"/>
  <Stars radius={30} depth={20} count={700} factor={1.1} saturation={0} fade/>
  <OrbitControls enablePan={false} minDistance={4.2} maxDistance={7.5} rotateSpeed={.48} enableDamping dampingFactor={.08}/>
 </>
}


const planetPalettes: Record<string,{base:string;light:string;shadow:string;atmosphere:string}> = {
 'Caladan':{base:'#426d70',light:'#a5c9b9',shadow:'#203b49',atmosphere:'#8bc4d0'},
 'Giedi Prime':{base:'#343638',light:'#aaa99f',shadow:'#101214',atmosphere:'#8b9295'},
 'Kaitain':{base:'#778b9a',light:'#d2c8a7',shadow:'#354653',atmosphere:'#a9c9d4'},
 'Salusa Secundus':{base:'#86694e',light:'#c39b70',shadow:'#3c3029',atmosphere:'#b28b67'}
}
function PlanetaryGlobe({planet}:{planet:string}) {
 const palette=planetPalettes[planet] ?? planetPalettes['Kaitain']
 const geometry=useMemo(()=>{
  const g=new THREE.SphereGeometry(2,144,104),p=g.attributes.position,colors:number[]=[]
  const base=new THREE.Color(palette.base),light=new THREE.Color(palette.light),shadow=new THREE.Color(palette.shadow)
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   const broad=Math.sin(x*5.2+z*3.1)*Math.cos(y*6.8-z*2.4)
   const fine=Math.sin((x-z)*17+y*11)*0.18
   const bands=planet==='Caladan'?Math.sin(y*22+x*2)*0.12:planet==='Giedi Prime'?Math.sin((x+z)*13)*0.16:Math.sin(y*13-z*4)*0.08
   const tone=broad+fine+bands
   const color=tone>0?base.clone().lerp(light,Math.min(.72,tone*.48)):base.clone().lerp(shadow,Math.min(.78,-tone*.58))
   colors.push(color.r,color.g,color.b)
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g
 },[planet,palette])
 return <>
  <mesh geometry={geometry}><meshStandardMaterial vertexColors roughness={planet==='Caladan'?.72:1} metalness={planet==='Giedi Prime'?.12:0}/></mesh>
  {planet==='Caladan' && <mesh scale={1.012}><sphereGeometry args={[2,72,72]}/><meshBasicMaterial color="#b6d5d1" transparent opacity={.08} side={THREE.BackSide}/></mesh>}
  <mesh scale={1.055}><sphereGeometry args={[2,64,64]}/><meshBasicMaterial color={palette.atmosphere} transparent opacity={.075} side={THREE.BackSide}/></mesh>
  <ambientLight intensity={.72}/><directionalLight position={[-4,5,5]} intensity={2.7} color="#ffe0bd"/><pointLight position={[4,-2,-4]} intensity={12} distance={15} color={palette.atmosphere}/>
  <Stars radius={30} depth={20} count={650} factor={1.1} saturation={0} fade/>
  <OrbitControls enablePan={false} minDistance={4.2} maxDistance={7.5} rotateSpeed={.52}/>
 </>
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
  const [graphOpen, setGraphOpen] = useState(false)
  const [graphFocus, setGraphFocus] = useState('Paul Atreides')
  const [planetFocus, setPlanetFocus] = useState('Arrakis')
  const [locationFocus, setLocationFocus] = useState<string | null>('arrakis-arrakeen')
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
        <div className="dossier-copy"><h3>Overview</h3><p>{selected.detail}</p>{planetDossiers[selected.name] && <section className="lore-dossier" aria-label="Detailed source-labelled dossier">{planetDossiers[selected.name].map((section,index) => <article className="lore-section" key={section.heading}><div className="lore-section-head"><span>{String(index+1).padStart(2,"0")} / {String(planetDossiers[selected.name].length).padStart(2,"0")}</span><span className="lore-label">{section.label}</span></div><h3>{section.heading}</h3>{section.paragraphs.map((paragraph,i) => <p key={i}>{paragraph}</p>)}<p className="lore-source">{section.sourceNote}</p></article>)}</section>}{extendedDossiers[selected.name] && <section className="lore-dossier" aria-label="Detailed source-labelled dossier">{extendedDossiers[selected.name].map((section,index) => <article className="lore-section" key={section.heading}><div className="lore-section-head"><span>{String(index+1).padStart(2,"0")} / {String(extendedDossiers[selected.name].length).padStart(2,"0")}</span><span className="lore-label">{section.label}</span></div><h3>{section.heading}</h3>{section.paragraphs.map((paragraph,i) => <p key={i}>{paragraph}</p>)}<p className="lore-source">{section.sourceNote}</p></article>)}</section>}{characterDossiers[selected.name] && <section className="lore-dossier" aria-label="Detailed source-labelled character dossier">{characterDossiers[selected.name].map((section,index) => <article className="lore-section" key={section.heading}><div className="lore-section-head"><span>{String(index+1).padStart(2,"0")} / {String(characterDossiers[selected.name].length).padStart(2,"0")}</span><span className="lore-label">{section.label}</span></div><h3>{section.heading}</h3>{section.paragraphs.map((paragraph,i) => <p key={i}>{paragraph}</p>)}<p className="lore-source">{section.sourceNote}</p></article>)}</section>}<h3>Evidence & scope</h3><p>{selected.evidence}</p><h3>Film appearances</h3><p>{selected.film}</p><h3>Connected records</h3>
        <p className="relationship-explainer">Connections are typed to distinguish kinship, allegiance, affiliation, opposition and influence. Records without a sufficiently specific typed edge remain labelled as associations. Context notes describe the film-supported basis; ambiguous or indirect links are not presented as proven family or command relationships.</p>
        <div className="relationship-network typed-network" aria-label={`Typed relationships for ${selected.name}`}>
          <div className="network-core"><span>FOCUS RECORD</span><strong>{selected.name}</strong></div>
          <div className="network-branches">{relationships.map((edge,index) => <button className="network-node typed-node" key={edge.name + edge.kind} onClick={() => openRelated(edge.name)}><span className="network-node-index">{String(index+1).padStart(2,'0')}</span><span className="network-edge-kind">{edge.kind}</span><strong>{edge.name}</strong><small>{edge.context}</small><span className="network-open">OPEN DOSSIER ↗</span></button>)}</div>
        </div>{selected.source && <a className="image-credit" href={selected.source} target="_blank" rel="noreferrer">{selected.sourceLabel} ↗</a>} {!selected.source && <p className="image-credit">{selected.sourceLabel}</p>}</div>
      </article> : <>
        <div className="panel-heading"><p className="eyebrow">{data?.kicker}</p><h2>{data?.title}</h2><p>{data?.description}</p></div>
        <div className="archive-tools"><button className="back-button" onClick={() => { setActive(null); setQuery(''); setTypeFilter('ALL RECORDS') }}>← RETURN TO ARRIVAL</button><input aria-label="Search this section" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search this section..." /></div>
        <div className="type-filters" aria-label="Filter records by type">{availableTypes.map(type => <button key={type} className={typeFilter === type ? 'type-filter active' : 'type-filter'} onClick={() => setTypeFilter(type)}>{type === 'ALL RECORDS' ? type : type}</button>)}</div>
        {active === 'Universe' && <section className="planet-explorer" aria-label="Interactive planetary intelligence explorer">
          <div className="planet-explorer-head"><div><span className="eyebrow">PLANETARY INTELLIGENCE</span><h3>World dossiers</h3><p>Select a world to compare its depicted environment, imperial role and strategic importance.</p></div><span className="planet-counter">05 WORLDS · FILM RECORD</span></div>
          <div className="planet-selector">{archive.Universe.entries.map((planet,index) => <button key={planet.name} className={planetFocus === planet.name ? 'planet-tab active' : 'planet-tab'} onClick={() => { setPlanetFocus(planet.name); setLocationFocus(filmLocations.find(location => location.world === planet.name)?.id ?? null) }}><span>{String(index+1).padStart(2,'0')}</span><strong>{planet.name}</strong><small>{planet.type}</small></button>)}</div>
          {(() => { const intel = planetIntel[planetFocus]; const record = archive.Universe.entries.find(item => item.name === planetFocus); if (!intel || !record) return null; return <div className="planet-intel">
            <div className="planet-intel-visual"><img src={record.image} alt={record.imageAlt} /><div><span>WORLD PROFILE</span><strong>{planetFocus}</strong><small>{record.film}</small></div></div>
            <div className="planet-intel-copy"><div className="planet-facts"><div><span>ENVIRONMENT</span><p>{intel.environment}</p></div><div><span>IMPERIAL ROLE</span><p>{intel.imperialRole}</p></div><div><span>STRATEGIC VALUE</span><p>{intel.strategicValue}</p></div></div>
              <div className="planet-evidence"><div><span>FILM EVIDENCE</span><p>{intel.filmEvidence}</p></div><div><span>BOUNDARY OF THE RECORD</span><p>{intel.evidenceLimit}</p></div></div>
              <button className="back-button planet-open" onClick={() => setSelected(record)}>OPEN FULL DOSSIER ↗</button>
            </div>
          </div> })()}
        </section>}
        {active === 'Universe' && <section className="arrakis-3d-explorer" aria-label="Interactive three-dimensional planetary explorer">
 <div className="arrakis-3d-heading"><div><span className="eyebrow">PLANETARY SURFACE MODEL · INTERACTIVE</span><h3>{planetFocus === 'Arrakis' ? 'Arrakis, in three dimensions' : planetFocus + ' · planetary model'}</h3><p>Drag to rotate · Scroll or pinch to zoom · Select a world above to explore its visual environment.</p></div><span className="model-status">SCHEMATIC MODEL</span></div>
 <div className="arrakis-3d-layout">
  <div className="arrakis-canvas">{planetFocus === 'Arrakis' ? <Canvas camera={{position:[0,0,6.4],fov:42}} dpr={[1,1.5]} gl={{antialias:true,powerPreference:'low-power'}}><ArrakisGlobe selectedRegion={locationFocus ?? 'arrakis-arrakeen'} onSelect={setLocationFocus}/></Canvas> : <Canvas key={planetFocus} camera={{position:[0,0,6.4],fov:42}} dpr={[1,1.5]} gl={{antialias:true,powerPreference:'low-power'}}><PlanetaryGlobe planet={planetFocus}/></Canvas>}<span className="globe-caption">{planetFocus.toUpperCase()} · PROCEDURAL VISUALISATION</span></div>
  {planetFocus === 'Arrakis' ? <div className="arrakis-region-panel"><span className="eyebrow">REGION INDEX</span>{arrakisRegions.map((region,index)=><button key={region.id} className={locationFocus===region.id?'arrakis-region active':'arrakis-region'} onClick={()=>setLocationFocus(region.id)}><span>{String(index+1).padStart(2,'0')}</span><strong>{region.name}</strong><small>{region.kind}</small></button>)}{(()=>{const region=arrakisRegions.find(item=>item.id===locationFocus);return region?<div className="arrakis-region-detail"><span>{region.kind.toUpperCase()}</span><p>{region.note}</p></div>:null})()}</div> : <div className="arrakis-region-panel planetary-summary"><span className="eyebrow">WORLD PROFILE</span><div className="planet-summary-row"><span>ENVIRONMENT</span><p>{planetIntel[planetFocus]?.environment}</p></div><div className="planet-summary-row"><span>STRATEGIC ROLE</span><p>{planetIntel[planetFocus]?.strategicValue}</p></div><div className="planet-summary-row"><span>FILM RECORD</span><p>{planetIntel[planetFocus]?.filmEvidence}</p></div><button className="back-button planet-open" onClick={()=>{const record=archive.Universe.entries.find(item=>item.name===planetFocus);if(record)setSelected(record)}}>OPEN FULL DOSSIER ↗</button></div>}
 </div>
 <p className="arrakis-model-note">GEOGRAPHIC LIMITATION: these are procedural visualisations, not scanned planetary surfaces. Only Arrakis has illustrative region markers; all marker positions are schematic, and the films do not establish a complete planetary map or measured coordinates.</p>
</section>}
{active === 'Universe' && <section className="film-location-index" aria-label="Film-based location index">
          <div className="location-index-head"><div><span className="eyebrow">SCENE-LEVEL EVIDENCE INDEX</span><h3>Places on the film record</h3><p>Locations are grouped by world. Select a record to see the film sequence and the limits of what can be mapped.</p></div><span>{filmLocations.filter(item => item.world === planetFocus).length.toString().padStart(2,'0')} RECORDS · {planetFocus.toUpperCase()}</span></div>
          <div className="location-list">
            {filmLocations.filter(item => item.world === planetFocus).map(item => <button key={item.id} className={locationFocus === item.id ? 'location-row active' : 'location-row'} onClick={() => setLocationFocus(item.id)}>
              <span className="location-evidence">{item.evidence}</span><strong>{item.place}</strong><span className="location-film">{item.film}</span><span className="location-arrow">↗</span>
            </button>)}
            {filmLocations.filter(item => item.world === planetFocus).length === 0 && <p>No location records for this world.</p>}
          </div>
          {(() => { const item = filmLocations.find(location => location.id === locationFocus && location.world === planetFocus); if (!item) return null; return <article className="location-detail">
            <div><span className="eyebrow">{item.world} · {item.evidence}</span><h4>{item.place}</h4><p className="location-sequence">{item.film} <span>—</span> {item.sequence}</p></div>
            <div><span>WHAT THE FILMS SHOW</span><p>{item.whatTheFilmsShow}</p></div>
            <div><span>BOUNDARY OF THE RECORD</span><p>{item.boundary}</p></div>
          </article> })()}
          <p className="location-map-note">MAP STATUS: SCHEMATIC INDEX ONLY. The films do not provide enough consistent geographic information to plot every location to true coordinates; no invented distances or placements are shown.</p>
        </section>}
        {active === 'Characters' && <div className="graph-launch"><div><span className="eyebrow">INTERACTIVE RELATIONSHIP ATLAS</span><p>Trace the alliances, kinship, rivalries and institutional ties that shape the people of the Imperium.</p></div><button className="back-button" onClick={() => setGraphOpen(value => !value)}>{graphOpen ? 'CLOSE RELATIONSHIP MAP' : 'OPEN RELATIONSHIP MAP'} ↗</button></div>}
         {active === 'Characters' && graphOpen && <section className="global-graph" aria-label="Interactive character relationship graph">
           <div className="graph-controls"><label htmlFor="graph-focus">CENTRE THE MAP ON</label><select id="graph-focus" value={graphFocus} onChange={event => setGraphFocus(event.target.value)}>{archive.Characters.entries.map(person => <option key={person.name} value={person.name}>{person.name}</option>)}</select><span>{(relationshipEdges[graphFocus] ?? archive.Characters.entries.find(person => person.name === graphFocus)?.related.map(name => ({ name, kind: 'ASSOCIATION' as RelationshipKind, context: 'Editorial association; a more specific relationship is not established here' })) ?? []).length} CONNECTED RECORDS</span></div>
           {(() => { const focusPerson = archive.Characters.entries.find(person => person.name === graphFocus); const edges = relationshipEdges[graphFocus] ?? (focusPerson?.related ?? []).map(name => ({ name, kind: 'ASSOCIATION' as RelationshipKind, context: 'Editorial association; a more specific relationship is not established here' })); const nodes = edges.map((edge,index) => ({...edge,x:350+Math.cos((index/Math.max(edges.length,1))*Math.PI*2-Math.PI/2)*225,y:220+Math.sin((index/Math.max(edges.length,1))*Math.PI*2-Math.PI/2)*145})); return <><svg className="relationship-svg" viewBox="0 0 700 440" role="img" aria-label={`Relationship map centred on ${graphFocus}`}><defs><radialGradient id="graphGlow"><stop offset="0%" stopColor="#b88c58" stopOpacity=".35"/><stop offset="100%" stopColor="#b88c58" stopOpacity="0"/></radialGradient></defs><circle cx="350" cy="220" r="100" fill="url(#graphGlow)"/>{nodes.map(node => <g key={node.name}><line x1="350" y1="220" x2={node.x} y2={node.y} className="graph-edge-line"/><text x={(350+node.x)/2} y={(220+node.y)/2-7} className="graph-edge-label" textAnchor="middle">{node.kind}</text></g>)}<circle cx="350" cy="220" r="56" className="graph-centre"/><text x="350" y="215" className="graph-centre-label" textAnchor="middle">{graphFocus.split(' ').slice(0,2).join(' ')}</text><text x="350" y="234" className="graph-centre-sub" textAnchor="middle">FOCUS</text>{nodes.map(node => <g key={node.name+'-node'} className="graph-node" role="button" tabIndex={0} aria-label={`Open ${node.name}, ${node.kind}`} onClick={() => openRelated(node.name)} onKeyDown={event => { if(event.key === 'Enter' || event.key === ' '){event.preventDefault();openRelated(node.name)} }}><circle cx={node.x} cy={node.y} r="7"/><text x={node.x} y={node.y+20} textAnchor="middle">{node.name.length>22 ? node.name.slice(0,20)+'…' : node.name}</text></g>)}</svg><div className="graph-key">{nodes.map(node => <button key={node.name} onClick={() => openRelated(node.name)}><span>{node.kind}</span><strong>{node.name}</strong><small>{node.context}</small></button>)}</div></> })()}
           <p className="graph-caveat">Edges represent relationships supported by the two released films. They are directional editorial descriptions, not a claim that every connection is equal in power or duration.</p>
         </section>}
         {active === 'Chronology' && <p className="timeline-note">SEQUENCE OF EVENTS · NARRATIVE ORDER, NOT CALENDAR DATES</p>}<div className={active === 'Chronology' ? 'entry-grid timeline-grid' : 'entry-grid'}>{entries.map((entry, i) => <button className="entry-card image-card" key={entry.name} onClick={() => setSelected(entry)}><img src={entry.image} alt={entry.imageAlt} loading="lazy" /><span className="entry-index">{String(i + 1).padStart(2, '0')} / {active?.toUpperCase()}</span><span className="entry-type">{entry.type}</span><h3>{entry.name}</h3><p>{entry.note}</p><span className="entry-status">OPEN DOSSIER ↗</span></button>)}</div>
        {entries.length === 0 && <p className="empty-state">No entries match that search.</p>}
        <p className="panel-note">FILM CONTINUITY ONLY · THIRD-PARTY FILM IMAGERY · RIGHTS REMAIN WITH RESPECTIVE OWNERS</p>
      </>}
    </section>}
    <footer className="bottom-bar"><div><span className="status-mark" /> ARCHIVE STATUS: <b>CONTENT EXPANSION</b></div><div className="coordinates">ARRAKIS <span>·</span> THE IMPERIUM</div><div className="edition">FILM CONTINUITY <span>—</span> VOL. I</div></footer>
  </main>
}
