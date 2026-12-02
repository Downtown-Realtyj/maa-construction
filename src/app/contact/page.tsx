import { Label } from '../../components/ui/Button';
import { ContactDetails } from '../../components/ContactUs/ContactDetails';
import { ContactForm } from '../../components/ContactUs/ContactForm';

export function ContactPage() {
  return (
    <main className="min-h-full bg-ivory font-sans text-graphite">
      <section className="mx-auto grid max-w-300 grid-cols-1 gap-14 px-5 pb-24 pt-14 sm:px-8 md:pt-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Label>Contact Us</Label>

          <h1 className="mt-6 font-display text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-evergreen sm:text-[52px]">
            Discuss a project.
          </h1>

          <p className="mt-6 text-[16px] leading-relaxed text-muted">
            Share your requirement — construction, roads, electrical works or
            manpower — and the firm will respond to discuss scope, location and
            timelines.
          </p>

          <ContactDetails />
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ContactForm />
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
