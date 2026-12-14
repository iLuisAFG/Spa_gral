import { ArrowUpRight } from 'lucide-react';
import { spaConfig } from '../data/spaConfig';

export function Footer() {
  const { brand, navigation, social, footer } = spaConfig;

  return (
    <footer className="bg-[var(--bg-espresso)] text-[var(--ink-on-dark)]">
      <div className="editorial-wrap pt-16 pb-24 sm:pt-20 sm:pb-24">
        <div className="grid grid-cols-1 gap-12 border-b border-[var(--line-on-dark)] pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span
                className="text-[2rem] leading-none tracking-[0.04em] text-[var(--ink-on-dark)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {brand.name}
              </span>
              <span className="text-[0.74rem] tracking-[0.14em] text-[var(--ink-on-dark-muted)] uppercase">
                {brand.subtitle}
              </span>
            </div>

            <p className="mt-4 max-w-[40ch] text-[0.93rem] leading-[1.68] text-[var(--ink-on-dark-muted)]">
              {footer.closingStatement}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-7 lg:justify-items-end">
            <div>
              <p className="text-[0.75rem] font-medium tracking-[0.13em] text-[var(--ink-on-dark-muted)] uppercase">
                {footer.navigationTitle}
              </p>
              <ul className="mt-4 space-y-2.5">
                {navigation.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[36px] items-center text-[0.92rem] text-[rgba(245,241,235,0.86)] transition-colors hover:text-[var(--ink-on-dark)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[0.75rem] font-medium tracking-[0.13em] text-[var(--ink-on-dark-muted)] uppercase">
                {footer.socialTitle}
              </p>
              <ul className="mt-4 space-y-2.5">
                {social.map((item) => (
                  <li key={item.platform}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-[0.92rem] text-[rgba(245,241,235,0.86)] transition-colors hover:text-[var(--ink-on-dark)]"
                    >
                      <span>{item.platform}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col justify-between gap-3 text-[0.8rem] text-[var(--ink-on-dark-muted)] sm:flex-row sm:items-center">
          <p>{footer.copyright}</p>
          <p>
            {brand.neighborhood}, {brand.city} · {footer.photoCredits}
          </p>
        </div>
      </div>
    </footer>
  );
}
