import type { Metadata } from 'next';
import ServicesPage from '../../components/ServicesPage/ServicesPage';

export const metadata: Metadata = {
  title: 'Construction & Infrastructure Services in Patna',
  description:
    "Explore Maa Construction's services in civil construction, roads and bridges, power infrastructure, electrical substations, infrastructure development and manpower supply in Bihar.",
  alternates: {
    canonical: '/services',
  },
}

export default function Page() {
  return <ServicesPage />
}