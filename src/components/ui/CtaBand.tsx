import { Button } from './Button';
import { CONTACT } from '../../data/content';

export function CtaBand({
  heading = "Let's build what comes next.",
  body = 'Have an infrastructure, construction, electrical or manpower requirement? Connect with Maa Construction to discuss your project.',
  onContact,
}: {
  heading?: string
  body?: string
  onContact?: () => void
}) {
  return (
    <section className="bg-evergreen text-ivory">
      <div className="mx-auto grid max-w-300 grid-cols-1 gap-10 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-7">
          <span className="block h-px w-12 bg-brass" />
          <h2 className="mt-8 font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[48px] lg:text-[56px]">{heading}</h2>
        </div>
        <div className="flex flex-col justify-end md:col-span-5">
          <p className="text-[16px] leading-relaxed text-ivory/75 sm:text-[17px]">{body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button variant="brass" arrow onClick={onContact} className="group">
              Get in Touch
            </Button>
            <a href={CONTACT.phoneHref} className="text-[15px] text-ivory/80 underline-offset-4 hover:text-ivory hover:underline">
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};