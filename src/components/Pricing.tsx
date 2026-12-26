import { Check, MessageCircle } from 'lucide-react';
import { Reveal } from './Motion';

const PROGRAMME_INCLUDES: string[] = [
  'Free introductory session.',
  'Two-day practical training.',
  'No previous AI experience required.',
  'Voluntary participation.',
];

const WHATSAPP_MESSAGE =
  'Hello Banji Labs, I would like to know more about the AI Video Creation training and registration process.';

const WHATSAPP_URL = `https://wa.me/2349020525342?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <Reveal className="mx-auto max-w-[54ch] text-center">
          <p className="font-sans text-sm font-medium tracking-wide text-brand">
            Pricing &amp; Registration
          </p>

          <h2
            id="pricing-heading"
            className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-[-0.025em] text-ink"
          >
            Start your creative journey.
          </h2>

          <p className="mt-4 font-sans text-base leading-[1.7] text-ink-muted sm:text-[1.0625rem]">
            Explore artificial intelligence through our two-day practical
            training programme.
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mx-auto mt-12 max-w-[920px] rounded-3xl border border-ink/10 bg-white p-7 sm:p-10 lg:mt-14 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center md:gap-12">
            <div className="md:col-span-6">
              <p className="font-sans text-sm font-medium text-ink-muted">
                Programme
              </p>
              <h3 className="mt-1 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                AI Video Creation
              </h3>

              <div className="mt-7">
                <p className="font-display text-[clamp(2.75rem,5vw,3.75rem)] leading-none font-semibold tracking-[-0.03em] text-ink">
                  ₦2,000
                </p>
                <p className="mt-2.5 font-sans text-[0.9375rem] text-ink-muted">
                  per student for both training days.
                </p>
              </div>

              <div className="mt-7 rounded-2xl bg-surface-muted px-5 py-4">
                <p className="font-sans text-sm font-semibold text-brand">
                  Early registration offer: ₦1,500
                </p>
                <p className="mt-1 font-sans text-sm leading-relaxed text-ink/80">
                  for the first 10 registered students per participating school.
                </p>
              </div>
            </div>

            <div className="border-t border-ink/10 pt-8 md:col-span-6 md:border-t-0 md:border-l md:pt-0 md:pl-12">
              <p className="font-sans text-sm font-medium text-ink">
                Programme includes
              </p>

              <ul className="mt-5 space-y-3.5 font-sans text-[0.9375rem] leading-relaxed text-ink-muted">
                {PROGRAMME_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-muted text-brand">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-7 py-3.5 text-[0.9375rem] font-medium text-white transition-colors duration-150 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <MessageCircle className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span>Contact us for registration</span>
              </a>

              <p className="mt-4 font-sans text-xs leading-relaxed text-ink-muted">
                Payment and registration arrangements will be communicated
                before the training.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
