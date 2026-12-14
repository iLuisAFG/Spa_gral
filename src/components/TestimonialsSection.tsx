import { spaConfig } from '../data/spaConfig';

export function TestimonialsSection() {
  const { testimonialsSection } = spaConfig;

  return (
    <section id="resenas" className="bg-[var(--bg-stone)] py-20 sm:py-28 lg:py-32">
      <div className="editorial-wrap">
        <div className="max-w-[620px]">
          <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] tracking-[-0.018em] text-[var(--ink-primary)]">
            {testimonialsSection.heading}
          </h2>
          <p className="mt-4 max-w-[54ch] text-[0.98rem] leading-[1.68] text-[var(--ink-secondary)]">
            {testimonialsSection.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-10">
          {testimonialsSection.items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between border-t border-[var(--line-strong)] pt-7"
            >
              <blockquote
                className="text-[1.3rem] leading-[1.52] text-[var(--ink-primary)] sm:text-[1.36rem]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                “{item.quote}”
              </blockquote>

              <figcaption className="mt-7 border-t border-[var(--line-subtle)] pt-4">
                <div className="text-[0.92rem] font-medium text-[var(--ink-primary)]">
                  {item.author}
                </div>
                <div className="mt-0.5 text-[0.82rem] text-[var(--ink-secondary)]">
                  {item.treatment} · {item.context}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
