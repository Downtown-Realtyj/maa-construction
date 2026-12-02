import { CtaBand } from '../ui/CtaBand';
import { CapabilitiesIntroSection } from './sections/CapabilitiesIntroSection';
import { CoordinationSection } from './sections/CoordinationSection';
import { FieldsOfWorkSection } from './sections/FieldsOfWorkSection';
import { ScopeMatrixSection } from './sections/ScopeMatrixSection';

export default function CapabilitiesPage() {
  return (
    <main className="min-h-full bg-ivory font-sans text-graphite">
      <CapabilitiesIntroSection />
      <ScopeMatrixSection />
      <FieldsOfWorkSection />
      <CoordinationSection />
      <CtaBand />
    </main>
  );
};
