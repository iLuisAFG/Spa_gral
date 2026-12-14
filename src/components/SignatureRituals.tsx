import { ArrowUpRight, Check } from 'lucide-react';
import { spaConfig } from '../data/spaConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function SignatureRituals() {
  const { ritualsSection } = spaConfig;

  return (
    <section id="rituales" className="bg-[var(--bg-stone)] py-20 sm:py-28 lg:py-32">
      <div className="editorial-wrap">
        <div className="max-w-[640px]">
          <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] tracking-[-0.018em] text-[var(--ink-primary)]">
            {ritualsSection.heading}
          </h2>
          <p className="mt-4 max-w-[56ch] text-[0.98rem] leading-[1.68] text-[var(--ink-secondary)]">
            {ritualsSection.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-7">
          {ritualsSection.items.map((ritual) => (
            <article
              key={ritual.id}
              className="ritual-card-hover flex flex-col overflow-hidden rounded-[8px] border border-[var(--line-subtle)] bg-[var(--bg-chalk)]"
            >
              <div className="photo-zoom-frame overflow-hidden bg-[var(--bg-linen)]">
                <img
                  src={ritual.imageUrl}
                  alt={ritual.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--line-subtle)] pb-4">
                  <span className="tabular-nums text-[0.84rem] font-medium text-[var(--ink-secondary)]">
                    {ritual.duration}
                  </span>
                  <span className="tabular-nums text-[1.15rem] font-medium text-[var(--ink-primary)]">
                    {ritual.price}
                  </span>
                </div>

                <h3 className="mt-5 text-[1.72rem] leading-[1.15] text-[var(--ink-primary)]">
                  {ritual.name}
                </h3>

                <p className="mt-1.5 text-[0.83rem] font-medium text-[var(--brand-accent)]">
                  {ritual.note}
                </p>

                <p className="mt-3 text-[0.92rem] leading-[1.65] text-[var(--ink-secondary)]">
                  {ritual.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--line-subtle)] pt-5">
                  {ritual.includes.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-[0.87rem] leading-[1.55] text-[var(--ink-primary)]"
                    >
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent)]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <a
                    href={buildWhatsAppUrl(ritual.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press btn-primary-surface flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 text-[0.9rem] font-medium text-[var(--bg-chalk)]"
                  >
                    <span>{ritualsSection.reserveButtonLabel}</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
