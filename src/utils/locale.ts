/**
 * Marketing-site locale module.
 *
 * Owns everything the marketing pages need to know about locales: which ones
 * exist, how to resolve the current one from a request, how to localise a
 * path, and how to find the same page in another locale. Nothing else in the
 * codebase should parse `/en` out of a pathname or hard-code a locale prefix.
 *
 * Every function here is pure so it can be unit-tested without Astro.
 */

export const MARKETING_LOCALES = ['id', 'en'] as const;
export type MarketingLocale = (typeof MARKETING_LOCALES)[number];

export const DEFAULT_LOCALE: MarketingLocale = 'id';

/** Locales that carry a URL prefix (every locale except the default). */
const PREFIXED_LOCALES: readonly MarketingLocale[] = MARKETING_LOCALES.filter(
  locale => locale !== DEFAULT_LOCALE
);

/** Per-locale constants: display label, language tags and Intl tag. */
export const LOCALE_INFO: Record<
  MarketingLocale,
  {
    /** Human label for the language picker. */
    label: string;
    /** `<html lang>` and `hreflang` value. */
    lang: string;
    /** `og:locale` value. */
    ogLocale: string;
    /** schema.org `inLanguage` value. */
    inLanguage: string;
    /** BCP 47 tag for `Intl` formatting. */
    intl: string;
  }
> = {
  id: {
    label: 'Indonesia',
    lang: 'id',
    ogLocale: 'id_ID',
    inLanguage: 'id-ID',
    intl: 'id-ID',
  },
  en: {
    label: 'English',
    lang: 'en',
    ogLocale: 'en_US',
    inLanguage: 'en-US',
    intl: 'en-US',
  },
};

export function isMarketingLocale(value: unknown): value is MarketingLocale {
  return (
    typeof value === 'string' &&
    (MARKETING_LOCALES as readonly string[]).includes(value)
  );
}

/**
 * Split a pathname into the locale it is prefixed with and the rest of the
 * path. The default locale has no prefix.
 *
 *   '/en/blog/post-1/' -> { locale: 'en', path: '/blog/post-1/' }
 *   '/en'              -> { locale: 'en', path: '/' }
 *   '/kontak/'         -> { locale: 'id', path: '/kontak/' }
 */
export function splitLocale(pathname: string): {
  locale: MarketingLocale;
  path: string;
} {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const locale of PREFIXED_LOCALES) {
    const prefix = `/${locale}`;
    if (normalized === prefix) return { locale, path: '/' };
    if (normalized.startsWith(`${prefix}/`)) {
      return { locale, path: normalized.slice(prefix.length) };
    }
  }
  return { locale: DEFAULT_LOCALE, path: normalized };
}

/**
 * Resolve the locale of the current request. The pathname is authoritative
 * for marketing pages; `Astro.currentLocale` is only a fallback.
 */
export function resolveLocale(
  pathname: string,
  currentLocale?: string | undefined
): MarketingLocale {
  const { locale } = splitLocale(pathname);
  if (locale !== DEFAULT_LOCALE) return locale;
  if (isMarketingLocale(currentLocale)) return currentLocale;
  return DEFAULT_LOCALE;
}

/**
 * Ensure an extensionless site path ends with a slash, preserving any query
 * string or fragment. Astro's static output serves directory indexes at
 * `/path/`, so this is the canonical form used by links, hreflang and sitemap.
 */
export function trailingSlashPath(path: string): string {
  const match = path.match(/^([^?#]*)([?#].*)?$/);
  const pathname = match?.[1] ?? path;
  const suffix = match?.[2] ?? '';
  if (
    pathname === '' ||
    pathname.endsWith('/') ||
    /\.[a-z0-9]+$/i.test(pathname)
  ) {
    return path;
  }
  return `${pathname}/${suffix}`;
}

/**
 * Build a site-relative canonical path for a locale.
 *
 *   localePath('en', '/products')  -> '/en/products/'
 *   localePath('id', '/products')  -> '/products/'
 *   localePath('en')               -> '/en/'
 *   localePath('id')               -> '/'
 *   localePath('en', '#')          -> '#'   (fragments and absolute URLs pass through)
 */
export function localePath(locale: MarketingLocale, path = '/'): string {
  if (path.startsWith('#') || /^[a-z]+:/i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return trailingSlashPath(clean);
  if (clean === '/') return `/${locale}/`;
  return trailingSlashPath(`/${locale}${clean}`);
}

/**
 * The same page in every marketing locale, for hreflang links and the
 * language picker. Works from any localised or unlocalised pathname.
 */
export function alternatePaths(
  pathname: string
): Record<MarketingLocale, string> {
  const { path } = splitLocale(pathname);
  return Object.fromEntries(
    MARKETING_LOCALES.map(locale => [locale, localePath(locale, path)])
  ) as Record<MarketingLocale, string>;
}
