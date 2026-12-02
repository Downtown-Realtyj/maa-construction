import { Label } from '../../ui/Button';

export function BackgroundSection() {
  return (
    <section className="mx-auto grid max-w-300 grid-cols-1 gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <Label>Background</Label>
        <h2 className="mt-6 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-evergreen sm:text-[36px]">
          Established in 2006.
        </h2>
      </div>

      <div className="space-y-5 text-[17px] leading-[1.75] text-graphite lg:col-span-7 lg:col-start-6">
        <p>
          Maa Construction was established in 2006 by Dhananjay Kumar as a
          proprietorship firm in Patna, Bihar. It was set up to undertake
          construction and infrastructure work in the region, and has since
          broadened its scope across civil engineering, roads and bridges,
          power and electrical infrastructure, and manpower supply.
        </p>
        <p className="text-muted">
          The firm works as an execution partner: taking a defined scope,
          organising the people, materials and site resources it needs, and
          carrying it through in coordination with the client&apos;s engineers
          and consultants.
        </p>
      </div>
    </section>
  )
}
