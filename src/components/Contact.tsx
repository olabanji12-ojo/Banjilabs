import { MessageCircle, Phone } from 'lucide-react';
import { Reveal } from './Motion';

const PHONE_DISPLAY = '09020525342';
const PHONE_HREF = 'tel:09020525342';
const WHATSAPP_URL = 'https://wa.me/2349020525342';

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-surface-muted"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <Reveal className="mx-auto flex max-w-[620px] flex-col items-center text-center">
          <h2
            id="contact-heading"
            className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] font-medium tracking-[-0.025em] text-ink"
          >
            Have a question?
          </h2>

          <p className="mt-4 max-w-[48ch] font-sans text-base leading-[1.7] text-ink-muted sm:mt-5 sm:text-lg">
            Whether you&apos;re a parent, student or school administrator,
            we&apos;d love to hear from you.
          </p>

          <a
            href={PHONE_HREF}
            className="mt-7 inline-flex items-center gap-2.5 font-display text-xl font-medium tracking-[-0.015em] text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:text-2xl"
          >
            <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-8 py-3.5 text-[0.9375rem] font-medium text-white transition-colors duration-150 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
          >
            <MessageCircle className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
            <span>Contact us on WhatsApp</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
