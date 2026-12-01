import { Building2, Construction, Factory, HardHat, Route, UtilityPole, Zap } from 'lucide-react';
import type { Service } from '../../data/content';

const MAP = {
  building: Building2,
  route: Route,
  factory: Factory,
  pole: UtilityPole,
  zap: Zap,
  construction: Construction,
  hardhat: HardHat,
};

export function ServiceIcon({ icon, className = 'h-5 w-5' }: { icon: Service['icon']; className?: string }) {
  const Icon = MAP[icon]
  return <Icon className={className} strokeWidth={1.5} aria-hidden />
};