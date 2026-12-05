// Central registry for every image used by archive dossiers.
// Remote entries are temporary hotlinks pending verified local copies and reuse-rights review.
// Local archive graphics live in public/images/archive-graphics/.
export const imageAssets = {
  shaiHulud: 'https://i.blogs.es/4adfa1/dune-gusanos/1200_900.jpeg',
  ornithopter: 'https://imgix.bustle.com/uploads/image/2022/1/11/c98b86d2-752b-46bf-97bc-b79ca491bcac-thopter-dune.jpg',
  spiceHarvester: 'https://hd-report.com/wp-content/uploads/2022/01/Dune-2021-harvester-4k-still-scaled.jpg',
  paulSandworm: 'https://sffgazette.com/images/articles/banners/dune-part-two---paul-atreides-rides-a-massive-sandworm-in-stunning-extended-clip-ab7687.jpg',
  duel: 'https://m.media-amazon.com/images/M/MV5BZGY2NmRmOWYtN2YzNi00MDU5LTk0OGItYTY5NDdmMGRhMmJmXkEyXkFqcGc%40._V1_FMjpg_UX2160_.jpg',
  paulChani: 'https://images.unian.net/photos/2024_02/thumb_files/1200_0_1709135828-9410.jpg',
  caladan: 'https://images.prismic.io/true-north/84ed0069-31a6-4f80-9e5d-b079ed2498f1_dune-hero-image.jpg?auto=compress%2Cformat',
  giediPrime: 'https://cdn.kpbs.org/dims4/default/30f5585/2147483647/strip/true/crop/3507x2160%2B172%2B0/resize/1760x1084%21/quality/90/?url=http%3A%2F%2Fkpbs-brightspot.s3.us-west-2.amazonaws.com%2F5c%2F06%2Fb6d2d771455abe58c1ed9c74bdcd%2Frev-1-dun2-t3-0035r-high-res-jpeg.jpeg',
  emperor: 'https://storage.ghost.io/c/23/9d/239db059-1afb-46e0-b528-f9b9d95bf28c/content/images/size/w2000/2026/01/1226-Dune-Shaddam-Walken-on-throne.jpg',
  sardaukar: 'https://cdn.mos.cms.futurecdn.net/Xk76FzdHtFAchjp3H9Wkoi.jpg',
  beneGesserit: 'https://thefilmexperience.net/storage/2021/Dune-Rampling-incredible-costume.jpg?__SQUARESPACE_CACHEVERSION=1647912005343',
  houseAtreides: 'https://media.vanityfair.com/photos/5e94b114b263650008165bdb/master/w_%2Cc_limit/0520-Dune-Ebmed-02.jpg',
  duncan: 'https://imgix.bustle.com/uploads/image/2021/6/22/c1085039-b60c-49e3-b6a7-696669043fcf-momoa-dune-trailer02_wide.jpeg?crop=faces&dpr=2&fit=crop&h=208&w=370',
  rabban: 'https://static.kino.de/b0/27/3a/5856be1cb8b417fa65bf12656c_ZmMgODAwMDgwMDBmZmZmIDE2ODAgOTQ0A2I3NTYxODFhYjI2.jpeg',
  jamis: 'https://de.web.img2.acsta.net/pictures/21/09/15/10/56/4501264.jpg',
  paul: 'https://i.pinimg.com/736x/e1/bf/66/e1bf66d83ca9f11e723fe4ffdb8b32ce.jpg',
  jessica: 'https://www.noobz.ro/wp-content/uploads/2025/03/1741035309_Scena-Bene-Gesserit-Rebecca-Ferguson-si-a-dorit-cu-disperare.jpg',
  leto: 'https://hips.hearstapps.com/hmg-prod/images/dune-oscar-isaac-1630402764.jpeg?crop=0.419xw%3A1.00xh%3B0.380xw%2C0&resize=1200%3A%2A',
  chani: 'https://imgix.bustle.com/uploads/image/2024/3/7/8f8af566-13fe-4e26-8a7f-c321d9727065-mv5bodk5ztcxytktmmzhyi00otcyltk5ntktotnjmzgzzwjjzguwxkeyxkfqcgdeqxvymtuzmtg2odkz_v1_fmjpg_ux2160_.jpg?crop=faces&fit=crop&fm=jpg&h=1200&w=1200',
  stilgar: 'https://elcomercio.pe/resizer/v2/2VQQNAF7QFHHZAMRSNZJ6VMIUE.jpg?auth=9d0e7936d22016216c5dfbad77a60b8ecc0e9e465f97d3563df1491faa964949&height=1200&quality=75&smart=true&width=1600',
  feydRautha: 'https://hips.hearstapps.com/hmg-prod/images/austin-butler-feyd-rautha-harkonnen-dune-2-65e7089b95ffc.jpg?crop=0.630xw%3A1.00xh%3B0.205xw%2C0&resize=980%3A%2A',
  baron: 'https://imgix.bustle.com/uploads/image/2022/2/21/1ddcbbc8-d868-4bcf-8f87-d605c02efd3a-baron-harkonnen.jpeg?auto=format%2Ccompress&dpr=2&fit=max&h=510&q=50&w=760',
  gurney: 'https://i0.wp.com/nerdbot.com/wp-content/uploads/2021/10/gurney.dune_.joshbrolin.jpeg?fit=1920%2C1080&ssl=1',
  irulan: 'https://media.vogue.co.uk/photos/65dcc3c62f72372a45b52c3b/1%3A1/w_4000%2Ch_4000%2Cc_limit/DUN2-PRE-00396r.jpg',
  liet: 'https://images4.alphacoders.com/115/1159308.jpg'
} as const

export const archiveGraphic = (name: string) =>
  `/imperium-archive/images/archive-graphics/${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`
