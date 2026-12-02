export type Page = 'home' | 'about' | 'services' | 'capabilities' | 'experience' | 'contact';

export const IMAGES = {
  transmission: '/transmission.webp',
  bridge: '/bridge.webp',
  building: '/building.webp',
  substation: '/substation.webp',
  workforce: '/workforce.webp',
  solar: '/solar.webp',
  drainage: '/drainage.webp',
  highway: '/highway.webp',
};

export const CONTACT = {
  phone: '+91 90651 25003',
  phoneHref: 'tel:+919065125003',
  email: 'dhananjay.kmr5003@gmail.com',
  location: 'Patna, Bihar, India',
  proprietor: 'Dhananjay Kumar',
};

export type Service = {
  id: string
  name: string
  short: string
  description: string
  scope: string[]
  image: string
  icon: 'building' | 'route' | 'factory' | 'pole' | 'zap' | 'construction' | 'hardhat'
};

export const SERVICES: Service[] = [
  {
    id: 'buildings',
    name: 'Residential & Commercial Buildings',
    short: 'Structural and civil works for residential, institutional and commercial buildings.',
    description:
      'Civil construction of residential, institutional and commercial structures, from foundations and RCC frames to masonry, finishing and site services, executed to approved drawings and specifications.',
    scope: ['Foundations and RCC framework', 'Masonry, plastering and finishing', 'Internal roads, drainage and site services', 'Coordination with consultants and site engineers'],
    image: IMAGES.building,
    icon: 'building',
  },
  {
    id: 'roads',
    name: 'Roads & Bridges',
    short: 'Road formation, pavement, culverts and bridge-related civil works.',
    description:
      'Construction and improvement of roads and associated structures, including earthwork, sub-base and pavement layers, culverts, and civil works supporting bridge construction.',
    scope: ['Earthwork and road formation', 'Sub-base, base and bituminous layers', 'Culverts, drains and protection works', 'Civil works for bridge structures'],
    image: IMAGES.bridge,
    icon: 'route',
  },
  {
    id: 'power-generation',
    name: 'Power Generation',
    short: 'Civil and electrical works supporting power generation facilities.',
    description:
      'Civil, structural and electrical works that support power generation facilities, including foundations, equipment bases, cabling and allied site infrastructure.',
    scope: ['Equipment foundations and structures', 'Cable trenches and cabling works', 'Site development and allied civil works', 'Installation support and resource deployment'],
    image: IMAGES.solar,
    icon: 'factory',
  },
  {
    id: 'transmission',
    name: 'Transmission Lines',
    short: 'Tower foundations, erection and stringing support for transmission networks.',
    description:
      'Works for overhead transmission and distribution lines, including survey support, tower and pole foundations, erection, stringing and associated civil works along the route.',
    scope: ['Route survey support', 'Tower and pole foundations', 'Erection and stringing support', 'Right-of-way and access works'],
    image: IMAGES.transmission,
    icon: 'pole',
  },
  {
    id: 'substations',
    name: 'Electrical Substations',
    short: 'Civil and electrical works for distribution and switching substations.',
    description:
      'Civil and electrical works for substations, from yard development and equipment foundations to control buildings, earthing, cable trenches and fencing.',
    scope: ['Yard levelling and gravel spreading', 'Equipment and gantry foundations', 'Control room buildings', 'Earthing, cable trenches and fencing'],
    image: IMAGES.substation,
    icon: 'zap',
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure Development',
    short: 'Drainage, utilities and site infrastructure for public and private works.',
    description:
      'Supporting infrastructure that makes larger projects work: drainage systems, utility corridors, boundary walls, site development and allied civil works for public and private clients.',
    scope: ['Storm-water drains and culverts', 'Utility corridors and pipe laying', 'Boundary walls and site development', 'Allied civil and maintenance works'],
    image: IMAGES.drainage,
    icon: 'construction',
  },
  {
    id: 'manpower',
    name: 'Manpower Supply',
    short: 'Skilled and unskilled workforce deployed to project sites as required.',
    description:
      'Supply of skilled and unskilled manpower to project sites, with deployment planned around the scope, schedule and site requirements of each assignment.',
    scope: ['Skilled trades and technicians', 'Unskilled and semi-skilled labour', 'Multi-site deployment', 'Attendance and site coordination'],
    image: IMAGES.workforce,
    icon: 'hardhat',
  },
]

export const REGISTRATIONS = [
  { code: 'BRPNNL', name: 'Bihar Rajya Pul Nirman Nigam Limited', domain: 'Bridges' },
  { code: 'BSRDC', name: 'Bihar State Road Development Corporation Limited', domain: 'Roads' },
  { code: 'RCD', name: 'Road Construction Department, Government of Bihar', domain: 'Roads' },
  { code: 'NBPDCL', name: 'North Bihar Power Distribution Company Limited', domain: 'Power distribution' },
  { code: 'SBPDCL', name: 'South Bihar Power Distribution Company Limited', domain: 'Power distribution' },
];