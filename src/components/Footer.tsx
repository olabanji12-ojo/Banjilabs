import logoLight from '../assets/banjilabs-logo-light.png';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Training', href: '#training' },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#home"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              aria-label="Banji Labs home"
            >
              <img
                src={logoLight}
                alt="banjilabs"
                width={800}
                height={207}
                className="h-7 w-auto object-contain sm:h-8"
              />
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-10 items-center font-sans text-[0.9375rem] text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <a
              href="tel:09020525342"
              className="font-sans text-[0.9375rem] text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              09020525342
            </a>
            <a
              href="https://wa.me/2349020525342"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[0.9375rem] text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="font-sans text-sm text-white/60">
            &copy; Banji Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
