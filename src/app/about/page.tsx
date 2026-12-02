import type { Metadata } from 'next';
import AboutPage from '../../components/AboutUs/AboutPage';

export const metadata: Metadata = {
  title: 'About Maa Construction',
  description:
    'Learn about Maa Construction, a Patna-based proprietorship established in 2006 by Dhananjay Kumar, working across civil construction, roads and bridges, power and electrical infrastructure, and manpower supply.',
  keywords: [
    'Maa Construction',
    'Maa Construction Patna',
    'infrastructure company in Patna',
    'civil construction company in Patna',
    'construction company in Bihar',
    'infrastructure development company in Bihar',
    'power infrastructure contractor',
    'manpower supply company in Patna',
  ],
  openGraph: {
    title: 'About Maa Construction',
    description:
      'Learn about Maa Construction, its background, proprietor, approach and core infrastructure business domains.',
    type: 'website',
  },
}

export default function Page() {
  return <AboutPage />
}
