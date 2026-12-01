import type { ReactNode } from 'react';
import { Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import { CONTACT } from '../../data/content';

type DetailProps = {
  icon: LucideIcon
  label: string
  children: ReactNode
}

function Detail({ icon: Icon, label, children }: DetailProps) {
  return (
    <div className="flex items-start gap-4 border-b border-stone py-5">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-stone text-evergreen">
        <Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </span>

      <div className="min-w-0">
        <dt className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted">
          {label}
        </dt>
        <dd className="mt-1 text-[16px] font-medium text-evergreen">
          {children}
        </dd>
      </div>
    </div>
  )
}

export function ContactDetails() {
  return (
    <>
      <dl className="mt-12 border-t border-stone">
        <Detail icon={Phone} label="Phone">
          <a href={CONTACT.phoneHref} className="hover:underline">
            {CONTACT.phone}
          </a>
        </Detail>

        <Detail icon={Mail} label="Email">
          <a href={`mailto:${CONTACT.email}`} className="break-all hover:underline">
            {CONTACT.email}
          </a>
        </Detail>

        <Detail icon={MapPin} label="Location">
          {CONTACT.location}
        </Detail>
      </dl>

      <p className="mt-8 text-[14px] text-muted">
        Proprietor:{' '}
        <span className="font-medium text-evergreen">{CONTACT.proprietor}</span>
      </p>
    </>
  )
}
