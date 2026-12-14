import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { spaConfig } from '../data/spaConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed z-40 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]"
      style={{
        right: 'calc(1.25rem + env(safe-area-inset-right, 0px))',
        bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(8px) scale(0.96)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-label={spaConfig.footer.floatingWhatsAppAriaLabel}
        className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[rgba(245,241,235,0.16)] bg-[var(--bg-espresso)] px-4.5 py-2.5 text-[0.86rem] font-medium text-[var(--ink-on-dark)] shadow-[0_14px_30px_-14px_rgba(24,20,17,0.55)]"
      >
        <span
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--brand-accent)] text-[var(--bg-chalk)]"
        >
          <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} />
        </span>
        <span className="pr-1">{spaConfig.footer.floatingWhatsAppLabel}</span>
      </a>
    </div>
  );
}
