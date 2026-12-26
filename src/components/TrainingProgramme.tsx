import { Check, Clapperboard, Palette, Sparkles } from 'lucide-react';
import {
  LEARNING_OUTCOMES,
  TRAINING_SESSIONS,
  type TrainingSession,
} from '../data/training';
import { Reveal, StaggerGroup, StaggerItem } from './Motion';

function SessionIcon({ type, isFree }: { type: TrainingSession['icon']; isFree: boolean }) {
  const iconClass = `h-5 w-5 ${isFree ? 'text-brand' : 'text-ink'}`;

  switch (type) {
    case 'discover':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'create':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'animate':
      return <Clapperboard className={iconClass} aria-hidden="true" />;
  }
}

export function TrainingProgramme() {
  return (
    <section
      id="training"
      aria-labelledby="training-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <Reveal className="max-w-[62ch]">
          <p className="font-sans text-sm font-medium tracking-wide text-brand">
            Training Programme
          </p>

          <h2
            id="training-heading"
            className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-[-0.025em] text-ink"
          >
            AI Video Creation
          </h2>

          <div className="mt-5 space-y-3 font-sans text-base leading-[1.7] text-ink-muted sm:text-[1.0625rem]">
            <p>
              Learn how a simple idea can be transformed into an animated video
              using artificial intelligence.
            </p>
            <p>
              The programme is beginner-friendly and designed for junior and
              senior secondary school students.
            </p>
          </div>
        </Reveal>

        <StaggerGroup
          stagger={0.08}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-7"
        >
          {TRAINING_SESSIONS.map((session) => (
            <StaggerItem
              key={session.id}
              className={`flex ${
                session.isFree ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <article
                className={`flex w-full flex-col rounded-3xl p-7 sm:p-8 ${
                  session.isFree
                    ? 'border border-brand/15 bg-surface-muted'
                    : 'border border-ink/10 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <p
                    className={`font-sans text-xs font-medium tracking-wide uppercase ${
                      session.isFree ? 'text-brand' : 'text-ink-muted'
                    }`}
                  >
                    {session.label}
                  </p>

                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      session.isFree ? 'bg-white' : 'bg-surface-muted'
                    }`}
                  >
                    <SessionIcon type={session.icon} isFree={session.isFree} />
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink">
                  {session.title}
                </h3>

                <ul className="mt-6 space-y-3.5 font-sans text-[0.9375rem] leading-relaxed text-ink-muted">
                  {session.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className={`mt-1 h-4 w-4 shrink-0 ${
                          session.isFree ? 'text-brand' : 'text-ink/50'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.08} className="mt-16 border-t border-ink/10 pt-12 lg:mt-20 lg:pt-14">
          <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-[1.75rem]">
            What students will gain
          </h3>

          <ul className="mt-7 grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:mt-8">
            {LEARNING_OUTCOMES.map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-3.5 font-sans text-base leading-[1.6] text-ink/85"
              >
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-muted text-brand">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
