import { Code2, ExternalLink, Film, GraduationCap } from 'lucide-react';
import instructorPhoto from '../assets/emmanuel-ojo.webp';
import { MediaReveal, Reveal } from './Motion';

interface Credential {
  label: string;
  icon: 'education' | 'software' | 'video';
}

const CREDENTIALS: Credential[] = [
  { label: 'B.Sc. Computer Science', icon: 'education' },
  { label: 'Software Development', icon: 'software' },
  { label: 'AI Video Creation', icon: 'video' },
];

const PORTFOLIO_URL = 'https://banji01.vercel.app/';

function CredentialIcon({ type }: { type: Credential['icon'] }) {
  const iconClass = 'h-4 w-4 shrink-0 text-brand';

  switch (type) {
    case 'education':
      return <GraduationCap className={iconClass} aria-hidden="true" />;
    case 'software':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'video':
      return <Film className={iconClass} aria-hidden="true" />;
  }
}

export function Instructor() {
  return (
    <section
      id="instructor"
      aria-labelledby="instructor-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16 xl:gap-20">
          <MediaReveal className="w-full md:col-span-5 lg:col-span-5">
            <div className="mx-auto max-w-[440px] overflow-hidden rounded-3xl bg-surface-muted md:mx-0 md:max-w-none">
              <img
                src={instructorPhoto}
                alt="Emmanuel Ojo, Founder of Banji Labs"
                width={810}
                height={1080}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
          </MediaReveal>

          <Reveal delay={0.08} className="flex flex-col items-start md:col-span-7 lg:col-span-7">
            <p className="font-sans text-sm font-medium tracking-wide text-brand">
              Meet your instructor
            </p>

            <h2
              id="instructor-heading"
              className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-ink"
            >
              Emmanuel Ojo
            </h2>

            <p className="mt-3 font-sans text-base font-medium text-ink sm:text-lg">
              Founder, Banji Labs
            </p>

            <p className="mt-1 font-sans text-sm text-ink-muted sm:text-base">
              Software Engineer, Web Developer &amp; AI Video Creator
            </p>

            <div className="mt-7 max-w-[54ch] space-y-4 font-sans text-base leading-[1.7] text-ink-muted sm:text-[1.0625rem]">
              <p>
                I&apos;m a Computer Science graduate of Osun State University
                with experience in software development, artificial intelligence
                and creative video production.
              </p>

              <p>
                With approximately three years of web development experience and
                a passion for teaching, my goal is to help young minds explore
                technology and discover their creative potential.
              </p>
            </div>

            <ul
              aria-label="Professional credentials"
              className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-ink/10 pt-7"
            >
              {CREDENTIALS.map((credential) => (
                <li
                  key={credential.label}
                  className="inline-flex items-center gap-2.5 font-sans text-sm font-medium text-ink/85 sm:text-[0.9375rem]"
                >
                  <CredentialIcon type={credential.icon} />
                  <span>{credential.label}</span>
                </li>
              ))}
            </ul>

            <a
              href={PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 font-sans text-[0.9375rem] font-medium text-ink transition-colors duration-150 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <span>View my portfolio</span>
              <ExternalLink
                className="h-4 w-4 text-ink-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
