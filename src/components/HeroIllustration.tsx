interface HeroIllustrationProps {
  src?: string;
  alt?: string;
  className?: string;
}

export function HeroIllustration({
  src,
  alt = 'Students exploring creative AI projects at Banji Labs',
  className = '',
}: HeroIllustrationProps) {
  if (src) {
    return (
      <div className={`relative w-full overflow-hidden rounded-3xl bg-surface-muted ${className}`}>
        <img
          src={src}
          alt={alt}
          className="aspect-[4/3] w-full object-cover object-top sm:aspect-[5/4] lg:aspect-square"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-3xl bg-surface-muted lg:aspect-square ${className}`}
      role="img"
      aria-label="Reserved space for Banji Labs custom creative illustration"
    >
      <div className="flex max-w-[260px] flex-col items-center gap-4 px-6 text-center">
        <svg
          width="72"
          height="72"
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
          <circle cx="27" cy="30" r="5" fill="#245CE5" fillOpacity="0.18" />
          <path
            d="M18 48L31 35L41 44L47 38L54 48"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="font-sans text-sm leading-relaxed text-ink-muted">
          Custom illustration placeholder
        </p>
      </div>
    </div>
  );
}
