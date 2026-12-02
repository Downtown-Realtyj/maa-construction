import type { Metadata } from 'next'
import CapabilitiesPage from '../../components/Capability/CapabilitiesPage';

export const metadata: Metadata = {
  title: 'Maa Construction Infrastructure Capabilities',
  description:
    'Explore Maa Construction’s capabilities in civil engineering, building construction, roads and bridges, power generation support, transmission lines, electrical substations and manpower supply in Bihar.',
  alternates: {
    canonical: '/capabilities',
  },
}

export default function Page() {
  return <CapabilitiesPage />
}
