import { spaConfig } from '../data/spaConfig';

/**
 * Construye un enlace directo a WhatsApp con el mensaje prellenado
 * usando el número centralizado en `src/data/spaConfig.ts`.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = spaConfig.brand.whatsappNumber.replace(/[^\d]/g, '');
  const message = customMessage ?? spaConfig.brand.whatsappGeneralMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
