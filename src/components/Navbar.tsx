
'use client'

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Logo } from './ui/Logo';
import { CONTACT, type Page } from '../data/content';

const NAV: { page: Page; label: string; href: string }[] = [
  { page: 'home', label: 'Home', href: '/' },
  { page: 'about', label: 'About', href: '/about' },
  { page: 'services', label: 'Services', href: '/services' },
  { page: 'contact', label: 'Contact', href: '/contact' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const open = openForPath === pathname

  // Determine active navigation item
  const isActive = (page: Page, href: string) => {
    const matchesPath =
      href === '/'
        ? pathname === '/'
        : pathname === href || pathname.startsWith(`${href}/`)

    // Capabilities is also considered part of Services
    const isCapabilities =
      page === 'services' &&
      (pathname === '/capabilities' ||
        pathname.startsWith('/capabilities/'))

    return matchesPath || isCapabilities
  }

  return (
    <header className="sticky top-0 z-40 border-b border-stone bg-ivory/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-19 max-w-300 items-center justify-between gap-6 px-5 sm:px-8">

        {/* Logo */}
        <Link href="/" aria-label="Go to homepage" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV.map((item) => {
            const active = isActive(item.page, item.href)

            return (
              <Link
                key={item.page}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2 text-[14px] font-medium transition-colors duration-150 ${
                  active
                    ? 'text-evergreen'
                    : 'text-muted hover:text-evergreen'
                }`}
              >
                {item.label}

                {active && (
                  <span className="absolute inset-x-0 -bottom-px h-px bg-brass" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3">

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden h-10 items-center justify-center rounded-md bg-evergreen px-5 text-[14px] font-medium text-ivory transition-colors duration-200 hover:bg-evergreen/90 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-evergreen sm:inline-flex"
          >
            Discuss a Project
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpenForPath(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-stone text-evergreen transition-colors hover:bg-stone/20 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-stone bg-ivory lg:hidden"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpenForPath(null)
            }
          }}
        >
          <ul className="mx-auto max-w-300 px-5 py-3 sm:px-8">
            {NAV.map((item) => {
              const active = isActive(item.page, item.href)

              return (
                <li key={item.page}>
                  <Link
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex w-full items-center justify-between border-b border-stone/70 py-4 text-left font-display text-[18px] font-semibold transition-colors ${
                      active
                        ? 'text-evergreen'
                        : 'text-graphite/80 hover:text-evergreen'
                    }`}
                  >
                    {item.label}

                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Mobile CTA */}
          <div className="mx-auto max-w-300 px-5 pb-6 sm:px-8">
            <Link
              href="/contact"
              onClick={() => setOpenForPath(null)}
              className="flex h-11 w-full items-center justify-center rounded-md bg-evergreen px-5 text-[14px] font-medium text-ivory transition-colors duration-200 hover:bg-evergreen/90"
            >
              Discuss a Project
            </Link>

            <a
              href={CONTACT.phoneHref}
              className="mt-4 block text-center text-[14px] text-muted transition-colors hover:text-evergreen"
            >
              {CONTACT.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
