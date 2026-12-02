import { IMAGES } from './content';

export const CAPABILITY_COLUMNS = [
  'Civil works',
  'Electrical works',
  'Workforce',
] as const;

export const CAPABILITY_MATRIX = [
  {
    name: 'Civil engineering and construction',
    note: 'Buildings, foundations and structures',
    cells: [true, false, true],
  },
  {
    name: 'Roads and bridges',
    note: 'Formation, pavement, culverts and bridge civil works',
    cells: [true, false, true],
  },
  {
    name: 'Power generation',
    note: 'Equipment bases, structures and cabling',
    cells: [true, true, true],
  },
  {
    name: 'Transmission-line infrastructure',
    note: 'Foundations, erection and stringing support',
    cells: [true, true, true],
  },
  {
    name: 'Electrical substations',
    note: 'Yard development, foundations, control rooms and earthing',
    cells: [true, true, true],
  },
  {
    name: 'Supporting infrastructure and workforce',
    note: 'Drainage, utilities and manpower deployment',
    cells: [true, false, true],
  },
] as const;

export const CAPABILITY_FIELDS = [
  {
    group: 'Civil',
    title: 'Buildings, roads and bridges',
    body: 'Structural and civil works that form the physical base of public and private infrastructure.',
    points: [
      'RCC structures and building works',
      'Road formation and pavement layers',
      'Culverts, drains and bridge civil works',
    ],
    image: IMAGES.building,
    imageAlt: 'Illustrative photograph of building construction work',
  },
  {
    group: 'Power',
    title: 'Generation, transmission and substations',
    body: 'Civil and electrical works across the power chain — from generation sites to transmission lines and switching yards.',
    points: [
      'Foundations and equipment structures',
      'Tower and pole works, with stringing support',
      'Substation yards, earthing and cabling',
    ],
    image: IMAGES.substation,
    imageAlt: 'Illustrative photograph of an electrical substation',
  },
  {
    group: 'Support',
    title: 'Infrastructure development and workforce',
    body: 'The drainage, utilities and people that support larger infrastructure works and site schedules.',
    points: [
      'Storm-water drains and utility corridors',
      'Site development and boundary works',
      'Skilled and unskilled manpower supply to multiple sites',
    ],
    image: IMAGES.drainage,
    imageAlt: 'Illustrative photograph of drainage infrastructure construction',
  },
] as const;

export const COORDINATION_STEPS = [
  {
    title: 'Requirement',
    body: 'Scope, drawings, location and timeline reviewed with the client.',
  },
  {
    title: 'Resource plan',
    body: 'People, materials and equipment planned for the scope.',
  },
  {
    title: 'Mobilisation',
    body: 'Workforce and resources deployed to site.',
  },
  {
    title: 'Execution',
    body: 'Work carried out in coordination with the client’s engineers.',
  },
  {
    title: 'Handover',
    body: 'Completion documented and closed out with the client.',
  },
] as const;
