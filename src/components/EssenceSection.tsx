import { spaConfig } from '../data/spaConfig';

export function EssenceSection() {
  const { essence } = spaConfig;

  return (
    <section id="esencia" className="bg-[var(--bg-stone)] py-20 sm:py-28 lg:py-32">
      <div className="editorial-wrap">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Composición fotográfica asimétrica (sin captions bajo imagen) */}
          <div className="grid grid-cols-12 items-end gap-4 sm:gap-5 lg:col-span-6">
            <div className="photo-zoom-frame col-span-8 overflow-hidden rounded-[6px] bg-[var(--bg-linen)]">
              <img
                src={essence.primaryImageUrl}
                alt={essence.primaryImageAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <div className="photo-zoom-frame col-span-4 overflow-hidden rounded-[6px] bg-[var(--bg-linen)]">
              <img
                src={essence.detailImageUrl}
                alt={essence.detailImageAlt}
                loading="lazy"
                decoding="async"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>

          {/* Relato editorial y pilares en formato arquitectónico limpio */}
          <div className="lg:col-span-6 lg:pl-4">
            <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.018em] text-[var(--ink-primary)]">
              {essence.heading}
            </h2>

            <p className="mt-6 max-w-[56ch] text-[1.03rem] leading-[1.72] text-[var(--ink-primary)]">
              {essence.leadParagraph}
            </p>

            <p className="mt-4 max-w-[56ch] text-[0.96rem] leading-[1.72] text-[var(--ink-secondary)]">
              {essence.bodyParagraph}
            </p>

            <dl className="mt-10 border-t border-[var(--line-subtle)]">
              {essence.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="grid grid-cols-1 gap-1.5 border-b border-[var(--line-subtle)] py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <dt className="text-[0.94rem] font-medium text-[var(--ink-primary)] sm:col-span-5">
                    {pillar.title}
                  </dt>
                  <dd className="text-[0.9rem] leading-[1.6] text-[var(--ink-secondary)] sm:col-span-7">
                    {pillar.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
