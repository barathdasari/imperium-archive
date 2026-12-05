export type FilmLocation = {
  id: string
  world: string
  place: string
  film: string
  sequence: string
  evidence: 'ON SCREEN' | 'NAMED / REFERENCED' | 'NOT ESTABLISHED'
  whatTheFilmsShow: string
  boundary: string
}

export const filmLocations: FilmLocation[] = [
  { id: 'arrakis-arrakeen', world: 'Arrakis', place: 'Arrakeen', film: 'Dune (2021)', sequence: 'Atreides arrival and residence', evidence: 'ON SCREEN', whatTheFilmsShow: 'The Atreides establish their seat in the city; palace interiors, ceremonial spaces and the surrounding settlement are shown.', boundary: 'The films do not provide a complete street plan or a reliable scale map of the city.' },
  { id: 'arrakis-sietch-tabr', world: 'Arrakis', place: 'Sietch Tabr', film: 'Dune (2021) · Dune: Part Two (2024)', sequence: 'Fremen refuge and community life', evidence: 'ON SCREEN', whatTheFilmsShow: 'The films show a Fremen sietch as a lived-in refuge, with communal spaces, water discipline and access into the surrounding rock.', boundary: 'The precise position of the sietch relative to other settlements is not mapped on screen.' },
  { id: 'arrakis-deep-desert', world: 'Arrakis', place: 'Deep desert', film: 'Dune (2021) · Dune: Part Two (2024)', sequence: 'Desert crossings, survival and sandworm encounters', evidence: 'ON SCREEN', whatTheFilmsShow: 'Open dunes, rocky formations, storms and sandworm territory are recurring environments in both films.', boundary: 'These sequences do not establish a single named region or a continuous navigable geography.' },
  { id: 'arrakis-spice-fields', world: 'Arrakis', place: 'Spice fields and harvesting zones', film: 'Dune (2021) · Dune: Part Two (2024)', sequence: 'Harvester operations and Fremen attacks', evidence: 'ON SCREEN', whatTheFilmsShow: 'Industrial harvesters operate across exposed spice-bearing desert; ornithopters support operations and rescue.', boundary: 'No exact coordinates, field boundaries or complete distribution map are supplied.' },
  { id: 'arrakis-rocks', world: 'Arrakis', place: 'Rock formations and Fremen routes', film: 'Dune: Part Two (2024)', sequence: 'Fremen movement through the desert', evidence: 'ON SCREEN', whatTheFilmsShow: 'The film repeatedly uses rocky terrain as cover, travel corridors and points of refuge.', boundary: 'Individual formations are not consistently named or connected into a survey map.' },
  { id: 'caladan-castle', world: 'Caladan', place: 'Castle Caladan and surrounding coast', film: 'Dune (2021)', sequence: 'Opening Atreides household scenes and departure', evidence: 'ON SCREEN', whatTheFilmsShow: 'The film presents the Atreides home through castle interiors, green landscape, rain and coastal imagery.', boundary: 'The film does not establish a full planetary atlas or detailed settlement network.' },
  { id: 'giedi-arena', world: 'Giedi Prime', place: 'Harkonnen arena', film: 'Dune: Part Two (2024)', sequence: 'Feyd-Rautha’s arena spectacle', evidence: 'ON SCREEN', whatTheFilmsShow: 'The arena and its audience are shown in the film’s distinctive black-sun, monochrome visual treatment.', boundary: 'The arena sequence cannot be used to infer the planet’s complete climate, population or urban layout.' },
  { id: 'giedi-palace', world: 'Giedi Prime', place: 'Harkonnen palace / seat of power', film: 'Dune: Part Two (2024)', sequence: 'Baron and Harkonnen leadership scenes', evidence: 'ON SCREEN', whatTheFilmsShow: 'Interior spaces associated with Harkonnen rule are shown alongside the family’s political and military decisions.', boundary: 'The films do not provide a comprehensive plan of the palace or its relation to the arena.' },
  { id: 'salusa-sardaukar', world: 'Salusa Secundus', place: 'Sardaukar preparation site', film: 'Dune (2021)', sequence: 'Sardaukar ritual and military preparation', evidence: 'ON SCREEN', whatTheFilmsShow: 'The film depicts the Sardaukar’s ritualised preparation and establishes their connection to the Emperor’s military power.', boundary: 'The sequence is not a planetary survey; it does not establish wider settlements, terrain or civilian life.' },
  { id: 'kaitain-reference', world: 'Kaitain', place: 'Imperial reference', film: 'Dune (2021) · Dune: Part Two (2024)', sequence: 'Imperial geography and political context', evidence: 'NAMED / REFERENCED', whatTheFilmsShow: 'Kaitain belongs to the wider imperial setting referenced around the throne and Great Houses.', boundary: 'The released films do not provide a clearly established on-screen location sequence or a visual planetary profile for Kaitain.' }
]

export const locationWorlds = ['Arrakis', 'Caladan', 'Giedi Prime', 'Salusa Secundus', 'Kaitain'] as const
