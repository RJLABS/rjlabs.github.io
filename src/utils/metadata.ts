import { BRAND, CONTACT, OG_IMAGE_URL, SITE, SOCIAL } from '@/lib/site';
import { getCopy } from '@/copy';
import {
  LOCALE_INFO,
  MARKETING_LOCALES,
  alternatePaths,
  localePath,
  trailingSlashPath,
  type MarketingLocale,
} from '@utils/locale';

/** Absolute URL on the marketing site, using the directory-index form. */
export function absoluteUrl(path: string): string {
  if (/^[a-z]+:\/\//i.test(path)) return path;
  const normalized = path === '/' ? '/' : trailingSlashPath(path);
  return `${SITE.url}${normalized}`;
}

/**
 * Page-metadata module.
 *
 * Turns the five things a page knows about itself (locale, path, title,
 * description, kind) into everything the `<head>` needs: title, description,
 * Open Graph fields, canonical, hreflang alternates and schema.org JSON-LD
 * with the site boilerplate filled in. Pages never hand-write schema.org
 * objects or the site URL.
 *
 * Pure: takes plain values, returns plain values, so it can be snapshot-tested.
 */

/** What kind of thing the page is, for JSON-LD. */
export type PageKind =
  | { type: 'WebPage' }
  | {
      type: 'BlogPosting';
      /** Defaults to the site OG image when omitted. */
      image?: string;
      datePublished: Date;
      dateModified?: Date;
      author: string;
      tags?: string[];
      section?: string;
    }
  | { type: 'Article'; image?: string }
  | { type: 'Product' }
  | {
      type: 'Service';
      areaServed: {
        name: string;
        type: 'City' | 'AdministrativeArea' | 'Country';
      }[];
      serviceType?: string;
    }
  /** Landing page: emits `Organization` + `LocalBusiness` in a `@graph`. */
  | { type: 'Home' };

export interface PageMetadataInput {
  locale: MarketingLocale;
  /** Site-relative pathname of the page (`Astro.url.pathname`). */
  pathname: string;
  /** Page title without the site suffix. Omit on the home page. */
  title?: string;
  /** `<meta name="description">`; falls back to the site description. */
  description?: string;
  /** Open Graph / Twitter title; falls back to the site OG title. */
  ogTitle?: string;
  /**
   * Site section the page belongs to (e.g. "Blog"). When given and no
   * `ogTitle` is set, the OG title becomes `<title> | <section> | <site>`.
   */
  section?: string;
  kind?: PageKind;
  /** Emit `noindex, nofollow` (e.g. the 404 page). */
  noindex?: boolean;
  /** Visible page hierarchy for `BreadcrumbList` JSON-LD, root first. */
  breadcrumbs?: { name: string; path: string }[];
  /** Visible Q&A for `FAQPage` JSON-LD. */
  faq?: { question: string; answer: string }[];
}

export interface PageMetadata {
  lang: string;
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogLocale: string;
  ogLocaleAlternates: string[];
  ogType: 'website' | 'article';
  ogImageAlt: string;
  robots: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    section?: string;
    tags: string[];
  };
  jsonLd: Record<string, unknown> | Record<string, unknown>[];
}

export function buildPageMetadata(input: PageMetadataInput): PageMetadata {
  const { locale, pathname, kind = { type: 'WebPage' } } = input;
  const copy = getCopy(locale);
  const info = LOCALE_INFO[locale];

  const title = input.title
    ? `${input.title} | ${SITE.title}`
    : kind.type === 'Home'
      ? copy.site.ogTitle
      : SITE.title;
  const description = input.description ?? copy.site.description;
  const ogTitle =
    input.ogTitle ??
    (input.title
      ? input.section && input.section !== input.title
        ? `${input.title} | ${input.section} | ${SITE.title}`
        : `${input.title} | ${SITE.title}`
      : copy.site.ogTitle);
  const ogDescription = input.description ?? copy.site.ogDescription;
  const canonical = absoluteUrl(pathname);
  const ogType =
    kind.type === 'BlogPosting' || kind.type === 'Article'
      ? 'article'
      : 'website';
  const ogImageAlt = `${BRAND.name} \u2014 ${BRAND.tagline}`;
  const ogLocaleAlternates = MARKETING_LOCALES.filter(
    alt => alt !== locale
  ).map(alt => LOCALE_INFO[alt].ogLocale);
  const robots = input.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const paths = alternatePaths(pathname);
  const alternates = input.noindex
    ? []
    : MARKETING_LOCALES.map(alt => ({
        hreflang: LOCALE_INFO[alt].lang,
        href: absoluteUrl(paths[alt]),
      }));

  const article =
    kind.type === 'BlogPosting'
      ? {
          publishedTime: kind.datePublished.toISOString(),
          modifiedTime: kind.dateModified?.toISOString(),
          section: kind.section,
          tags: kind.tags ?? [],
        }
      : undefined;

  const publisher = {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: BRAND.name,
    logo: { '@type': 'ImageObject', url: `${SITE.url}/brand.svg` },
    sameAs: [SOCIAL.instagram],
  };

  let jsonLd: Record<string, unknown> | Record<string, unknown>[];
  switch (kind.type) {
    case 'BlogPosting':
      jsonLd = {
        '@type': 'BlogPosting',
        headline: input.title,
        description,
        image: kind.image ?? OG_IMAGE_URL,
        datePublished: kind.datePublished.toISOString(),
        ...(kind.dateModified
          ? { dateModified: kind.dateModified.toISOString() }
          : {}),
        author: { '@type': 'Organization', name: kind.author },
        publisher,
        url: canonical,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        ...(kind.section ? { articleSection: kind.section } : {}),
        ...(kind.tags?.length ? { keywords: kind.tags.join(', ') } : {}),
      };
      break;
    case 'Article':
      jsonLd = {
        '@type': 'Article',
        headline: input.title,
        description,
        image: kind.image ?? OG_IMAGE_URL,
        author: { '@type': 'Organization', name: BRAND.name },
        publisher,
        url: canonical,
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      };
      break;
    case 'Product':
      jsonLd = {
        '@type': 'Product',
        '@id': canonical,
        url: canonical,
        name: input.title,
        description,
        image: OG_IMAGE_URL,
        category: 'IoT monitoring devices',
        brand: { '@type': 'Brand', name: BRAND.name },
        offers: {
          '@type': 'Offer',
          url: canonical,
          priceCurrency: 'IDR',
          price: 1,
        },
      };
      break;
    case 'Service':
      jsonLd = {
        '@type': 'Service',
        '@id': canonical,
        url: canonical,
        name: input.title,
        description,
        image: OG_IMAGE_URL,
        serviceType: kind.serviceType ?? input.title,
        provider: {
          '@type': 'Organization',
          '@id': `${SITE.url}/#organization`,
          name: BRAND.name,
          legalName: BRAND.legalName,
          url: SITE.url,
          email: CONTACT.email,
          telephone: `+${CONTACT.whatsappDigits}`,
          sameAs: [SOCIAL.instagram],
        },
        areaServed: kind.areaServed.map(area => ({
          '@type': area.type,
          name: area.name,
        })),
      };
      break;
    case 'Home': {
      const org = {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: BRAND.name,
        legalName: BRAND.legalName,
        url: SITE.url,
        slogan: BRAND.tagline,
        email: CONTACT.email,
        telephone: `+${CONTACT.whatsappDigits}`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: CONTACT.address.street,
          addressLocality: CONTACT.address.locality,
          addressRegion: CONTACT.address.regionFull,
          addressCountry: CONTACT.address.country,
        },
        logo: `${SITE.url}/brand.svg`,
        sameAs: [SOCIAL.instagram],
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        knowsLanguage: ['id', 'en'],
        knowsAbout: [
          'Data logger',
          'AWLR',
          'IoT telemetry',
          'Gateway IoT',
          'Dashboard monitoring',
          'Sumur pantau',
          'Monitoring indoor dan outdoor',
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: CONTACT.email,
          telephone: `+${CONTACT.whatsappDigits}`,
          areaServed: 'ID',
          availableLanguage: ['id', 'en'],
        },
      };
      const localBusiness = {
        '@type': 'LocalBusiness',
        '@id': `${SITE.url}/#localbusiness`,
        name: BRAND.name,
        legalName: BRAND.legalName,
        url: SITE.url,
        slogan: BRAND.tagline,
        email: CONTACT.email,
        telephone: `+${CONTACT.whatsappDigits}`,
        image: `${SITE.url}/brand.svg`,
        sameAs: [SOCIAL.instagram],
        address: {
          '@type': 'PostalAddress',
          streetAddress: CONTACT.address.street,
          addressLocality: CONTACT.address.locality,
          addressRegion: CONTACT.address.regionFull,
          addressCountry: CONTACT.address.country,
        },
        areaServed: { '@type': 'Country', name: 'Indonesia' },
        knowsLanguage: ['id', 'en'],
        hasMap: CONTACT.mapsUrl,
        knowsAbout: [
          'Data logger',
          'AWLR',
          'IoT telemetry',
          'Gateway IoT',
          'Dashboard monitoring',
          'Sumur pantau',
        ],
        parentOrganization: { '@id': `${SITE.url}/#organization` },
      };
      jsonLd = [
        {
          '@type': 'WebPage',
          '@id': canonical,
          url: canonical,
          name: title,
          description,
          inLanguage: info.inLanguage,
          isPartOf: {
            '@type': 'WebSite',
            '@id': `${SITE.url}/#website`,
            url: absoluteUrl(localePath(locale)),
            name: SITE.title,
            description: copy.site.descriptionShort,
            inLanguage: info.inLanguage,
          },
        },
        org,
        localBusiness,
      ];
      break;
    }
    default:
      jsonLd = {
        '@type': 'WebPage',
        '@id': canonical,
        url: canonical,
        name: ogTitle,
        description,
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE.url}/#website`,
          url: absoluteUrl(localePath(locale)),
          name: SITE.title,
          description: copy.site.descriptionShort,
          inLanguage: info.inLanguage,
        },
      };
  }

  const extras: Record<string, unknown>[] = [];
  if (input.breadcrumbs?.length) {
    extras.push({
      '@type': 'BreadcrumbList',
      itemListElement: input.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    });
  }
  if (input.faq?.length) {
    extras.push({
      '@type': 'FAQPage',
      mainEntity: input.faq.map(item => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }
  if (extras.length) {
    jsonLd = Array.isArray(jsonLd)
      ? [...jsonLd, ...extras]
      : [{ ...jsonLd, inLanguage: info.inLanguage }, ...extras];
  }

  return {
    lang: info.lang,
    title,
    description,
    ogTitle,
    ogDescription,
    ogLocale: info.ogLocale,
    ogLocaleAlternates,
    ogType,
    ogImageAlt,
    robots,
    canonical,
    alternates,
    article,
    jsonLd: Array.isArray(jsonLd)
      ? { '@context': 'https://schema.org', '@graph': jsonLd }
      : {
          '@context': 'https://schema.org',
          ...jsonLd,
          inLanguage: info.inLanguage,
        },
  };
}
