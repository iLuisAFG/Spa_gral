import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { spaConfig } from '../data/spaConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function LocationSection() {
  const { locationSection, brand } = spaConfig;
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="ubicacion" className="bg-[var(--bg-stone)] py-20 sm:py-28 lg:py-32">
      <div className="editorial-wrap">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] tracking-[-0.018em] text-[var(--ink-primary)]">
              {locationSection.heading}
            </h2>
            <p className="mt-4 max-w-[56ch] text-[0.98rem] leading-[1.68] text-[var(--ink-secondary)]">
              {locationSection.intro}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--line-subtle)] pt-8 sm:grid-cols-2">
              {/* Dirección y acceso */}
              <div>
                <h3
                  className="text-[0.78rem] font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {locationSection.addressLabel}
                </h3>
                <address className="mt-3 not-italic">
                  <p className="text-[0.98rem] font-medium text-[var(--ink-primary)]">
                    {locationSection.addressLine1}
                  </p>
                  <p className="mt-1 text-[0.94rem] leading-[1.6] text-[var(--ink-secondary)]">
                    {locationSection.addressLine2}
                  </p>
                </address>
                <p className="mt-3 text-[0.86rem] leading-[1.6] text-[var(--ink-muted)]">
                  {locationSection.parkingNote}
                </p>

                <div className="mt-6 space-y-2 border-t border-[var(--line-subtle)] pt-5">
                  <h3
                    className="text-[0.78rem] font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {locationSection.contactLabel}
                  </h3>
                  <a
                    href={`tel:${brand.phoneDisplay.replace(/\s+/g, '')}`}
                    className="flex min-h-[36px] items-center gap-2.5 text-[0.94rem] text-[var(--ink-primary)] tabular-nums transition-colors hover:text-[var(--brand-accent)]"
                  >
                    <Phone className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{brand.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${brand.email}`}
                    className="flex min-h-[36px] items-center gap-2.5 text-[0.94rem] text-[var(--ink-primary)] transition-colors hover:text-[var(--brand-accent)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--ink-muted)]" strokeWidth={1.5} aria-hidden="true" />
                    <span>{brand.email}</span>
                  </a>
                </div>
              </div>

              {/* Horarios */}
              <div>
                <h3
                  className="text-[0.78rem] font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {locationSection.hoursLabel}
                </h3>
                <dl className="mt-3 divide-y divide-[var(--line-subtle)]">
                  {locationSection.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex items-baseline justify-between gap-4 py-3 text-[0.93rem]"
                    >
                      <dt className="text-[var(--ink-secondary)]">{entry.days}</dt>
                      <dd className="tabular-nums font-medium text-[var(--ink-primary)]">
                        {entry.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Acciones finales */}
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press btn-primary-surface inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[var(--brand-accent)] px-7 text-[0.9375rem] font-medium text-[var(--bg-chalk)]"
              >
                <span>{locationSection.bookingCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
              </a>

              <a
                href={locationSection.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press btn-outline-dark inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[var(--line-strong)] px-7 text-[0.9375rem] font-medium text-[var(--ink-primary)]"
              >
                <MapPin className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <span>{locationSection.mapsButtonLabel}</span>
              </a>
            </div>
          </div>

          <div className="photo-zoom-frame overflow-hidden rounded-[6px] bg-[var(--bg-linen)] lg:col-span-5">
            <img
              src={locationSection.imageUrl}
              alt={locationSection.imageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
