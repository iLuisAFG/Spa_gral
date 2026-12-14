import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ArrowUpRight, Clock } from 'lucide-react';
import { spaConfig } from '../data/spaConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function ServicesMenu() {
  const { servicesSection } = spaConfig;
  const categories = servicesSection.categories;
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [clipPath, setClipPath] = useState('inset(0 100% 0 0 round 999px)');

  const activeCategory = categories[activeIndex];

  const updateClipPath = useCallback(() => {
    const track = trackRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!track || !activeTab) return;

    const trackWidth = track.offsetWidth;
    if (trackWidth === 0) return;

    const leftPx = activeTab.offsetLeft;
    const rightPx = trackWidth - (leftPx + activeTab.offsetWidth);

    setClipPath(
      `inset(0px ${Math.max(0, rightPx).toFixed(1)}px 0px ${Math.max(0, leftPx).toFixed(1)}px round 999px)`
    );
  }, [activeIndex]);

  useLayoutEffect(() => {
    updateClipPath();
  }, [updateClipPath]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(() => {
      updateClipPath();
    });
    observer.observe(track);
    window.addEventListener('resize', updateClipPath);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateClipPath);
    };
  }, [updateClipPath]);

  const handleSelectCategory = (index: number) => {
    setActiveIndex(index);
    const target = tabRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = categories.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      handleSelectCategory(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="servicios" className="bg-[var(--bg-linen)] py-20 sm:py-28 lg:py-32">
      <div className="editorial-wrap">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[620px]">
            <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] tracking-[-0.018em] text-[var(--ink-primary)]">
              {servicesSection.heading}
            </h2>
            <p className="mt-4 max-w-[56ch] text-[0.98rem] leading-[1.68] text-[var(--ink-secondary)]">
              {servicesSection.intro}
            </p>
          </div>
          <p className="text-[0.82rem] text-[var(--ink-muted)] lg:text-right">
            {servicesSection.currencyNote}
          </p>
        </div>

        {/* Pestañas con transición clip-path estilo Emil Kowalski */}
        <div className="relative -mx-5 mt-10 sm:mx-0">
          <div className="no-scrollbar overflow-x-auto px-5 pr-12 sm:px-0 sm:pr-0">
            <div className="inline-flex rounded-full border border-[var(--line-subtle)] bg-[var(--bg-chalk)] p-1.5">
              <div ref={trackRef} className="relative flex items-center">
                {/* Capa base interactiva */}
                <div role="tablist" aria-label="Categorías de tratamientos" className="flex items-center gap-1">
                  {categories.map((category, index) => {
                    const isSelected = index === activeIndex;
                    return (
                      <button
                        key={category.id}
                        ref={(el) => {
                          tabRefs.current[index] = el;
                        }}
                        id={`tab-${category.id}`}
                        role="tab"
                        type="button"
                        aria-selected={isSelected}
                        aria-controls={`panel-${category.id}`}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => handleSelectCategory(index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        className="btn-press relative min-h-[44px] shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-[0.89rem] font-medium whitespace-nowrap text-[var(--ink-secondary)] transition-colors duration-150"
                      >
                        {category.label}
                      </button>
                    );
                  })}
                </div>

                {/* Capa duplicada activa recortada por clip-path con coordenadas exactas en px */}
                <div
                  aria-hidden="true"
                  className="tabs-clip-overlay pointer-events-none absolute inset-0 flex items-center gap-1 rounded-full bg-[var(--brand-accent)]"
                  style={{ clipPath }}
                >
                  {categories.map((category) => (
                    <span
                      key={category.id}
                      className="flex min-h-[44px] shrink-0 items-center rounded-full px-5 py-2.5 text-[0.89rem] font-medium whitespace-nowrap text-[var(--bg-chalk)]"
                    >
                      {category.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Indicador visual sutil de desplazamiento horizontal en pantallas móviles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[var(--bg-linen)] via-[rgba(236,230,220,0.72)] to-transparent sm:hidden"
          />
        </div>

        {/* Carta de servicios del grupo seleccionado */}
        <div
          key={activeCategory.id}
          id={`panel-${activeCategory.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory.id}`}
          className="service-panel-enter mt-8 overflow-hidden rounded-[8px] border border-[var(--line-subtle)] bg-[var(--bg-chalk)]"
        >
          <div className="border-b border-[var(--line-subtle)] px-6 py-5 sm:px-9 sm:py-6">
            <p className="text-[0.94rem] leading-[1.6] text-[var(--ink-secondary)]">
              {activeCategory.summary}
            </p>
          </div>

          <ul className="divide-y divide-[var(--line-subtle)]">
            {activeCategory.items.map((service) => (
              <li
                key={service.id}
                className="service-row-hover transition-colors duration-150"
              >
                <div className="flex flex-col gap-5 px-6 py-6 sm:px-9 sm:py-7 md:flex-row md:items-center md:justify-between md:gap-8">
                  <div className="max-w-[600px]">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-[1.42rem] leading-[1.2] text-[var(--ink-primary)] sm:text-[1.55rem]">
                        {service.name}
                      </h3>

                      {service.badge && (
                        <span className="inline-flex items-center rounded-full bg-[var(--brand-accent-soft)] px-2.5 py-0.5 text-[0.74rem] font-medium tracking-[0.02em] text-[var(--brand-accent)]">
                          {service.badge}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-[0.92rem] leading-[1.65] text-[var(--ink-secondary)]">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line-subtle)] pt-4 md:shrink-0 md:flex-nowrap md:justify-end md:gap-7 md:border-t-0 md:pt-0">
                    <div className="flex items-baseline gap-4 md:flex-col md:items-end md:gap-0.5">
                      <span className="tabular-nums text-[1.12rem] font-medium tracking-[-0.01em] text-[var(--ink-primary)]">
                        {service.price}
                      </span>
                      <span className="tabular-nums inline-flex items-center gap-1.5 text-[0.82rem] text-[var(--ink-muted)]">
                        <Clock className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        {service.duration}
                      </span>
                    </div>

                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${servicesSection.reserveButtonLabel} ${service.name} (${service.duration})`}
                      className="btn-press btn-outline-dark inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--line-strong)] px-5 text-[0.86rem] font-medium text-[var(--ink-primary)]"
                    >
                      <span>{servicesSection.reserveButtonLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.65} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
