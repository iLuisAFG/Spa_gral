import { spaConfig } from '../data/spaConfig';

/**
 * Aplica los colores de acento, tipografías y metadatos definidos en
 * `src/data/spaConfig.ts` para que cambiar la identidad del cliente
 * solo requiera editar ese archivo.
 */
export function applyBrandTheme(): void {
  const { theme, brand } = spaConfig;
  const root = document.documentElement;

  root.style.setProperty('--brand-accent', theme.accentColor);
  root.style.setProperty('--brand-accent-hover', theme.accentHoverColor);
  root.style.setProperty('--brand-accent-soft', theme.accentSoftColor);
  root.style.setProperty('--brand-bronze', theme.bronzeAccent);
  root.style.setProperty('--font-display', theme.displayFont);
  root.style.setProperty('--font-body', theme.bodyFont);

  document.title = brand.metaTitle;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', brand.metaDescription);
  }

  const fontLink = document.getElementById('brand-google-fonts') as HTMLLinkElement | null;
  if (fontLink && fontLink.href !== theme.googleFontsUrl) {
    fontLink.href = theme.googleFontsUrl;
  }
}
