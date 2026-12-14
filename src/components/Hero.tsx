import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { spaConfig } from '../data/spaConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Hero() {
  const { hero } = spaConfig;
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[var(--bg-espresso)] text-[var(--ink-on-dark)]"
    >
      {/* Fotografía editorial full-bleed */}
      <div className="absolute inset-0">
        <img
          src={hero.imageUrl}
          alt={hero.imageAlt}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22, 18, 15, 0.50) 0%, rgba(22, 18, 15, 0.24) 40%, rgba(22, 18, 15, 0.78) 100%)',
          }}
        />
      </div>

      {/* Composición editorial sobre el borde inferior, siempre visible sobre el fold */}
      <div className="editorial-wrap relative z-10 pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-[740px]">
          <h1 className="hero-enter-1 text-[clamp(2.45rem,5.6vw,4.5rem)] leading-[1.04] tracking-[-0.02em] text-[var(--ink-on-dark)]">
            {hero.headline}
          </h1>

          <p className="hero-enter-2 mt-5 max-w-[54ch] text-[clamp(1rem,1.45vw,1.15rem)] leading-[1.65] font-light text-[rgba(245,241,235,0.90)]">
            {hero.subtitle}
          </p>

          <div className="hero-enter-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press btn-primary-surface inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[var(--brand-accent)] px-7 text-[0.9375rem] font-medium text-[var(--bg-chalk)]"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCtaHref}
              className="btn-press btn-outline-light inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[rgba(245,241,235,0.52)] bg-[rgba(22,18,15,0.22)] px-7 text-[0.9375rem] font-medium text-[var(--ink-on-dark)]"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
            </a>
          </div>

          <p className="hero-enter-3 mt-8 border-t border-[rgba(245,241,235,0.22)] pt-4 text-[0.835rem] tracking-[0.02em] text-[rgba(245,241,235,0.82)] tabular-nums">
            {hero.detailLine}
          </p>
        </div>
      </div>
    </section>
  );
}
