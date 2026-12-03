import { Suspense } from 'react';
import { io } from 'next/cache';
import Link from 'next/link';
import { Logo } from './ui/Logo';
import { CONTACT, SERVICES, type Page } from '../data/content';
import { footerLinks } from '../utils/footerConstant';

const LINKS: { page: Page; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'about', label: 'About Us' },
  { page: 'services', label: 'Our Services' },
  { page: 'capabilities', label: 'Infrastructure Capabilities' },
  { page: 'contact', label: 'Contact Us' },
];

export function SiteFooter() {
  return (
    <footer className="bg-evergreen text-ivory">
      <div className="mx-auto grid max-w-300 grid-cols-1 gap-12 px-5 pb-10 pt-16 sm:px-8 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <Logo tone="light" />

          <p className="mt-6 max-w-[320px] text-[14px] leading-relaxed text-ivory/70">
            An infrastructure development and construction firm based in Patna, Bihar, working across civil, power and electrical infrastructure,
            and manpower supply since 2006.
          </p>

          <ul className="mt-6 flex gap-4">
            {footerLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/75 hover:text-ivory"
                  aria-label={link.label}
                >
                  {link.icon({ size: 24, className: "h-6 w-6" })}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brass">Company</h3>
          <ul className="mt-5 space-y-3">
            {LINKS.map((l) => (
              <li key={l.page}>
                <Link href={`/${l.page}`} className="text-left text-[14px] text-ivory/75 transition-colors duration-150 hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brass">Services</h3>
          <ul className="mt-5 space-y-3">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link href="/services" className="text-left text-[14px] text-ivory/75 transition-colors duration-150 hover:text-ivory">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-brass">Contact</h3>
          <dl className="mt-5 space-y-4 text-[14px]">
            <div>
              <dt className="text-ivory/50">Phone</dt>
              <dd>
                <a href={CONTACT.phoneHref} className="text-ivory hover:underline">
                  {CONTACT.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ivory/50">Email</dt>
              <dd>
                <a href={`mailto:${CONTACT.email}`} className="break-all text-ivory hover:underline">
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ivory/50">Location</dt>
              <dd className="text-ivory">{CONTACT.location}</dd>
            </div>
            <div>
              <dt className="text-ivory/50">Proprietor</dt>
              <dd className="text-ivory">{CONTACT.proprietor}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-300 flex-col gap-2 px-5 py-6 text-[12px] text-ivory/50 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            ©{' '}
            <Suspense fallback={<span className="inline-block w-[2.5em]" aria-hidden="true" />}>
              <CurrentYear />
            </Suspense>{' '}
            Maa Construction. All rights reserved.
          </p>
          <p>Photography on this site is illustrative and does not depict completed Maa Construction projects.</p>
        </div>
      </div>
    </footer>
  );
}

async function CurrentYear() {
  await io();
  return <span>{new Date().getFullYear()}</span>;
}
