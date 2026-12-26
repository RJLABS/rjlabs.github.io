import { CONTACT } from '@/lib/site';
import { getCopy } from '@/copy';
import type { MarketingLocale } from '@utils/locale';

/**
 * WhatsApp deep links. Text templates live in the copy table per locale
 * (docs/PLAN.md §5); the number comes from the single business source.
 */
export function waLink(locale: MarketingLocale, message: string): string {
  void locale;
  const text = encodeURIComponent(message);
  return `https://wa.me/${CONTACT.whatsappDigits}?text=${text}`;
}

export function waGeneralLink(locale: MarketingLocale): string {
  return waLink(locale, getCopy(locale).whatsapp.general);
}

export function waProductLink(
  locale: MarketingLocale,
  product: string
): string {
  return waLink(locale, getCopy(locale).whatsapp.product(product));
}
