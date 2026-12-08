export type DigitalFamilyProductId =
  | 'roaflow'
  | 'pitch-hotshot'
  | 'hockey-gaze'
  | 'my360vision'
  | 'legemio'
  | '4theblueprint'
  | 'grcstatus'

export type DigitalFamilyProduct = {
  id: DigitalFamilyProductId
  name: string
  url: string
  domain: string
  image: string
  imagePosition?: string
}

/**
 * Canonical registry for the ROALLA Digital Family.
 * Keep this ownership list separate from the delivery portfolio, which also includes client work.
 */
export const digitalFamilyProducts: readonly DigitalFamilyProduct[] = [
  {
    id: 'roaflow',
    name: 'RoaFlow',
    url: 'https://www.roaflow.com/',
    domain: 'roaflow.com',
    image: '/images/digital-family/roaflow.webp',
  },
  {
    id: 'pitch-hotshot',
    name: 'Pitch Hotshot',
    url: 'https://www.pitchhotshot.com/',
    domain: 'pitchhotshot.com',
    image: '/pitchhotshotsnapshot.opt.webp',
  },
  {
    id: 'hockey-gaze',
    name: 'Hockey Gaze',
    url: 'https://www.hockeygaze.com/',
    domain: 'hockeygaze.com',
    image: '/Hockeygaze_snapshot.opt.webp',
    imagePosition: 'object-top',
  },
  {
    id: 'my360vision',
    name: 'My360Vision',
    url: 'https://www.my360vision.com/en',
    domain: 'my360vision.com',
    image: '/360visionsnapshot.opt.webp',
    imagePosition: 'object-top',
  },
  {
    id: 'legemio',
    name: 'Legemio',
    url: 'https://www.legemio.com/',
    domain: 'legemio.com',
    image: '/images/digital-family/legemio.webp',
  },
  {
    id: '4theblueprint',
    name: '4 The Blueprint',
    url: 'https://www.4theblueprint.com/',
    domain: '4theblueprint.com',
    image: '/blueprintsnapshot.opt.webp',
    imagePosition: 'object-top',
  },
  {
    id: 'grcstatus',
    name: 'GRCStatus',
    url: 'https://www.grcstatus.com/',
    domain: 'grcstatus.com',
    image: '/grcstatussnapshot.opt.webp',
    imagePosition: 'object-top',
  },
]
