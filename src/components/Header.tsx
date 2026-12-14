import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { spaConfig } from '../data/spaConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const whatsappUrl = buildWhatsAppUrl();
  const isSolid = scrolled || menuOpen;

  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[var(--bg-espresso)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--ink-on-dark)]"
      >
        Ir al contenido principal
      </a>

      <header
        className="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-180 ease-[cubic-bezier(0.23,1,0.32,1)]"
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
          backgroundColor: isSolid ? 'rgba(245, 241, 235, 0.96)' : 'rgba(24, 20, 17, 0.14)',
          backdropFilter: isSolid ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: isSolid ? 'blur(12px)' : 'none',
          borderBottom: isSolid
            ? '1px solid var(--line-subtle)'
            : '1px solid rgba(245, 241, 235, 0.14)',
          color: isSolid ? 'var(--ink-primary)' : 'var(--ink-on-dark)',
        }}
      >
        <div className="editorial-wrap flex h-[72px] items-center justify-between gap-6">
          <a
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            className="btn-press inline-flex items-baseline gap-2.5 py-2"
            aria-label={`${spaConfig.brand.name} — ${spaConfig.brand.subtitle}`}
          >
            <span
              className="text-[1.65rem] leading-none tracking-[0.04em]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {spaConfig.brand.name}
            </span>
            <span
              className="hidden text-[0.72rem] font-medium tracking-[0.14em] uppercase opacity-75 sm:inline"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              {spaConfig.brand.subtitle}
            </span>
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
            {spaConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-underline relative py-2 text-[0.875rem] font-normal tracking-[0.01em] opacity-90 transition-opacity duration-200 hover:opacity-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-press hidden h-11 items-center gap-2 rounded-full px-5 text-[0.875rem] font-medium lg:inline-flex ${
                isSolid
                  ? 'btn-primary-surface bg-[var(--brand-accent)] text-[var(--bg-chalk)]'
                  : 'btn-outline-light border border-[rgba(245,241,235,0.55)] bg-[rgba(24,20,17,0.28)] text-[var(--ink-on-dark)]'
              }`}
            >
              <span>{spaConfig.navigation.primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
              style={{
                border: isSolid
                  ? '1px solid var(--line-strong)'
                  : '1px solid rgba(245, 241, 235, 0.4)',
              }}
            >
              {menuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil pantalla completa con sensación nativa */}
      <div
        id="menu-movil"
        role="dialog"
        aria-modal="true"
        aria-label={spaConfig.navigation.mobileMenuTitle}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 lg:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`mobile-drawer-backdrop fixed inset-0 bg-[rgba(24,20,17,0.45)] ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`mobile-drawer-panel fixed inset-0 flex h-[100dvh] flex-col justify-between bg-[var(--bg-stone)] px-6 text-[var(--ink-primary)] ${
            menuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
          style={{
            paddingTop: 'calc(92px + env(safe-area-inset-top, 0px))',
            paddingBottom: 'calc(28px + env(safe-area-inset-bottom, 0px))',
          }}
        >
          <nav aria-label="Navegación móvil" className="flex flex-col border-t border-[var(--line-subtle)]">
            {spaConfig.navigation.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className="btn-press flex min-h-[58px] items-center justify-between border-b border-[var(--line-subtle)] text-[1.7rem] leading-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--ink-muted)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="btn-press btn-primary-surface flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-accent)] px-6 text-[0.95rem] font-medium text-[var(--bg-chalk)]"
            >
              <span>{spaConfig.hero.primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>

            <div className="flex flex-col gap-1 text-[0.82rem] text-[var(--ink-secondary)] sm:flex-row sm:items-center sm:justify-between">
              <span>{spaConfig.navigation.mobileMenuFooterNote}</span>
              <span className="shrink-0 whitespace-nowrap tabular-nums">
                {spaConfig.brand.phoneDisplay}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
