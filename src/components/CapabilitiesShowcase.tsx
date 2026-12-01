'use client'

import Image from 'next/image';
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Label } from './ui/Button';
import { CAPABILITIES } from '../data/home-data';

export function CapabilitiesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCapability = CAPABILITIES[activeIndex] ?? CAPABILITIES[0];

  return (
    <section className="bg-evergreen text-ivory">
      <div className="mx-auto max-w-300 px-5 py-20 sm:px-8 md:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Label tone="light">Infrastructure capabilities</Label>
            <h2 className="mt-6 font-display text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
              One firm, six fields of work.
            </h2>
          </div>

          <p className="self-end text-[16px] leading-relaxed text-ivory/70 lg:col-span-5 lg:col-start-8">
            From the civil structure to the electrical yard and the people on
            site — scope that often sits with several contractors can be
            coordinated through one.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <ul className="lg:col-span-5" aria-label="Infrastructure capabilities">
            {CAPABILITIES.map((capability, index) => {
              const isActive = index === activeIndex

              return (
                <li
                  key={capability.title}
                  className="border-t border-ivory/15 last:border-b"
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className="flex w-full items-start gap-4 py-5 text-left"
                  >
                    <span
                      className={`mt-2.5 h-px w-5 shrink-0 transition-colors duration-150 ${
                        isActive ? 'bg-brass' : 'bg-ivory/25'
                      }`}
                    />

                    <span>
                      <span
                        className={`block font-display text-[19px] font-semibold transition-colors duration-150 ${
                          isActive ? 'text-ivory' : 'text-ivory/55'
                        }`}
                      >
                        {capability.title}
                      </span>

                      {isActive && (
                        <span className="mt-2 block text-[14px] leading-relaxed text-ivory/70">
                          {capability.body}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="lg:col-span-7">
            <div className="relative aspect-3/2 overflow-hidden rounded-md bg-evergreen-soft">
              <Image
                src={activeCapability.image}
                alt={activeCapability.title}
                width={activeCapability.imageWidth}
                height={activeCapability.imageHeight}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[12px] text-ivory/50">
                Illustrative photograph.
              </p>

              <Link
                href="/capabilities"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-ivory transition-colors hover:text-brass"
              >
                Infrastructure capabilities
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
