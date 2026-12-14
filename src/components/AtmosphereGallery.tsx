import { spaConfig } from '../data/spaConfig';

export function AtmosphereGallery() {
  const { gallerySection } = spaConfig;
  const [first, second, third, fourth, fifth] = gallerySection.images;

  return (
    <section id="espacio" className="bg-[var(--bg-linen)] py-20 sm:py-28 lg:py-32">
      <div className="editorial-wrap">
        <div className="max-w-[620px]">
          <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] tracking-[-0.018em] text-[var(--ink-primary)]">
            {gallerySection.heading}
          </h2>
          <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-[1.68] text-[var(--ink-secondary)]">
            {gallerySection.intro}
          </p>
        </div>

        {/* Grid editorial asimétrico con bordes alineados y sin captions bajo fotografía */}
        <div className="mt-12 space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12">
            {first && (
              <div className="photo-zoom-frame overflow-hidden rounded-[6px] bg-[var(--bg-stone)] md:col-span-7">
                <img
                  src={first.url}
                  alt={first.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-[260px] w-full object-cover sm:h-[340px] lg:h-[430px]"
                />
              </div>
            )}

            {second && (
              <div className="photo-zoom-frame overflow-hidden rounded-[6px] bg-[var(--bg-stone)] md:col-span-5">
                <img
                  src={second.url}
                  alt={second.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-[280px] w-full object-cover sm:h-[340px] lg:h-[430px]"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-12">
            {third && (
              <div className="photo-zoom-frame overflow-hidden rounded-[6px] bg-[var(--bg-stone)] md:col-span-3">
                <img
                  src={third.url}
                  alt={third.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-[250px] w-full object-cover sm:h-[290px] lg:h-[330px]"
                />
              </div>
            )}

            {fourth && (
              <div className="photo-zoom-frame overflow-hidden rounded-[6px] bg-[var(--bg-stone)] md:col-span-4">
                <img
                  src={fourth.url}
                  alt={fourth.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-[250px] w-full object-cover sm:h-[290px] lg:h-[330px]"
                />
              </div>
            )}

            {fifth && (
              <div className="photo-zoom-frame overflow-hidden rounded-[6px] bg-[var(--bg-stone)] sm:col-span-2 md:col-span-5">
                <img
                  src={fifth.url}
                  alt={fifth.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-[250px] w-full object-cover sm:h-[290px] lg:h-[330px]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
