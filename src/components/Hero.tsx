import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeroIllustration } from './HeroIllustration';
import { EASE_OUT } from './Motion';

interface HeroProps {
  illustrationSrc?: string;
  illustrationAlt?: string;
}

export function Hero({ illustrationSrc, illustrationAlt }: HeroProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-24 lg:px-12 lg:pt-16 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 md:gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="flex flex-col items-start lg:col-span-7">
            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="font-display text-[clamp(2.25rem,5.2vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.03em] text-ink"
            >
              Introducing students to the creative possibilities of AI.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
              className="mt-6 max-w-[52ch] font-sans text-base leading-[1.7] text-ink-muted sm:mt-7 sm:text-lg"
            >
              We provide practical AI training for secondary school students,
              helping them explore technology, develop their creativity and
              bring their ideas to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
              className="mt-8 flex w-full flex-col gap-3.5 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="#training"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-brand px-7 py-3.5 text-[0.9375rem] font-medium text-white transition-colors duration-150 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                Explore our programme
              </a>

              <a
                href="#projects"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink/15 bg-white px-7 py-3.5 text-[0.9375rem] font-medium text-ink transition-colors duration-150 hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                View our projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT }}
            className="w-full lg:col-span-5"
          >
            <HeroIllustration
              src={illustrationSrc}
              alt={illustrationAlt}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
