import { IMAGES } from './content';

export const CAPABILITIES = [
  {
    title: 'Civil engineering and construction',
    body: 'Foundations, RCC structures and building works for residential, institutional and commercial use.',
    image: IMAGES.building,
    imageWidth: 1672,
    imageHeight: 941,
  },
  {
    title: 'Roads and bridges',
    body: 'Road formation, pavement layers, culverts and civil works supporting bridge construction.',
    image: IMAGES.highway,
    imageWidth: 1376,
    imageHeight: 768,
  },
  {
    title: 'Power generation',
    body: 'Foundations, structures, cabling and site works supporting generation facilities.',
    image: IMAGES.solar,
    imageWidth: 1264,
    imageHeight: 848,
  },
  {
    title: 'Transmission-line infrastructure',
    body: 'Tower and pole foundations, erection and stringing support along the line route.',
    image: IMAGES.transmission,
    imageWidth: 928,
    imageHeight: 1152,
  },
  {
    title: 'Electrical substations',
    body: 'Yard development, equipment foundations, control rooms, earthing and fencing.',
    image: IMAGES.substation,
    imageWidth: 1264,
    imageHeight: 848,
  },
  {
    title: 'Supporting infrastructure and workforce',
    body: 'Drainage and utility works, and skilled and unskilled manpower deployed to site.',
    image: IMAGES.workforce,
    imageWidth: 1264,
    imageHeight: 848,
  },
] as const

export const STRENGTHS = [
  {
    title: 'Established since 2006',
    body: 'A continuously operating business based in Patna, Bihar.',
  },
  {
    title: 'Multiple service capabilities',
    body: 'Seven service lines across buildings, roads, power and workforce.',
  },
  {
    title: 'Civil and electrical scope',
    body: 'Structural, road and electrical infrastructure works under one firm.',
  },
  {
    title: 'Skilled and unskilled manpower',
    body: 'Workforce supply planned around site requirements and schedules.',
  },
  {
    title: 'Project-specific coordination',
    body: 'Resources, materials and people organised for each assignment.',
  },
  {
    title: 'Public-sector registration experience',
    body: 'Familiar with contractor registration processes of state agencies.',
  },
] as const
