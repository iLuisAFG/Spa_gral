import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { spaConfig } from '../data/spaConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function FaqSection() {
  const { faqSection } = spaConfig;
  const [openId, setOpenId] = useState<string | null>(faqSection.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="preguntas" className="bg-[var(--bg-linen)] py-20 sm:py-28 lg:py-32">
      <div className="editorial-wrap">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] tracking-[-0.018em] text-[var(--ink-primary)]">
              {faqSection.heading}
            </h2>
            <p className="mt-4 max-w-[42ch] text-[0.96rem] leading-[1.68] text-[var(--ink-secondary)]">
              {faqSection.intro}
            </p>

            <div className="mt-8 border-t border-[var(--line-subtle)] pt-6">
              <p className="text-[0.88rem] text-[var(--ink-secondary)]">
                {faqSection.contactPrompt}
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-[0.92rem] font-medium text-[var(--brand-accent)] underline decoration-[rgba(91,107,88,0.4)] underline-offset-4 transition-colors hover:text-[var(--brand-accent-hover)]"
              >
                <span>{faqSection.contactCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.65} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="border-t border-[var(--line-subtle)] lg:col-span-8">
            {faqSection.items.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id} className="border-b border-[var(--line-subtle)]">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="btn-press flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                    >
                      <span
                        className="text-[1.28rem] leading-[1.28] text-[var(--ink-primary)] sm:text-[1.38rem]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--ink-primary)] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
                        style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    data-open={isOpen}
                    className="accordion-content"
                  >
                    <div className="accordion-inner">
                      <p className="max-w-[62ch] pb-6 text-[0.94rem] leading-[1.7] text-[var(--ink-secondary)]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
