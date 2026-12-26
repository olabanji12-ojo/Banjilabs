import { MediaReveal, Reveal } from './Motion';

interface AboutProps {
  imageSrc?: string;
  imageAlt?: string;
}

export function About({
  imageSrc,
  imageAlt = 'Banji Labs students participating in a practical AI training session',
}: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10 lg:gap-16 xl:gap-20">
          <MediaReveal className="order-2 w-full md:order-1 md:col-span-5 lg:col-span-6">
            {imageSrc ? (
              <div className="w-full overflow-hidden rounded-3xl bg-surface-muted">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center sm:aspect-[3/2] lg:aspect-[4/3]"
                />
              </div>
            ) : (
              <div
                className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-3xl bg-surface-muted sm:aspect-[5/4] lg:aspect-square"
                role="img"
                aria-label="Reserved space for Banji Labs about section image"
              >
                <div className="flex max-w-[240px] flex-col items-center gap-3.5 px-6 text-center">
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 72 72"
                    fill="none"
                    aria-hidden="true"
                    className="text-ink/20"
                  >
                    <rect
                      x="10"
                      y="14"
                      width="52"
                      height="44"
                      rx="10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="27"
                      cy="30"
                      r="5"
                      fill="#245CE5"
                      fillOpacity="0.18"
                    />
                    <path
                      d="M18 48L31 35L41 44L47 38L54 48"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="font-sans text-sm leading-relaxed text-ink-muted">
                    About image placeholder
                  </p>
                </div>
              </div>
            )}
          </MediaReveal>

          <Reveal className="order-1 flex flex-col items-start md:order-2 md:col-span-7 lg:col-span-6">
            <p className="font-sans text-sm font-medium tracking-wide text-brand">
              About Banji Labs
            </p>

            <h2
              id="about-heading"
              className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-[-0.025em] text-ink"
            >
              Helping young minds explore technology.
            </h2>

            <div className="mt-6 max-w-[54ch] space-y-5 font-sans text-base leading-[1.7] text-ink-muted sm:mt-7 sm:text-[1.0625rem]">
              <p>
                Banji Labs is a technology education initiative focused on
                introducing young minds to artificial intelligence, creativity
                and practical digital skills.
              </p>

              <p>
                Our goal is to help students understand technology beyond its
                everyday use, explore its possibilities and discover how they
                can use it to bring their own ideas to life.
              </p>

              <p>
                Through practical demonstrations and accessible training, we aim
                to make learning technology engaging, creative and approachable.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
