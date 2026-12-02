import { ServiceIcon } from '../ui/ServiceIcon';
import type { SERVICES } from '../../data/content';

type Service = (typeof SERVICES)[number]

interface ServicesIndexProps {
  services: readonly Service[] | Service[]
}

export function ServicesIndex({ services }: ServicesIndexProps) {
  return (
    <nav
      aria-label="Services on this page"
      className="border-y border-stone bg-paper"
    >
      <ul className="max-w-300 w-full mx-auto flex justify-center gap-x-8 gap-y-4 overflow-x-auto px-5 py-5 sm:px-8 lg:flex-wrap">
        {services.map((service) => (
          <li key={service.id} className="shrink-0">
            <a
              href={`#${service.id}`}
              className="flex items-center gap-2 text-[14px] font-medium text-muted transition-colors duration-150 hover:text-evergreen focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-evergreen"
            >
              <ServiceIcon icon={service.icon} className="h-4 w-4" />
              {service.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
