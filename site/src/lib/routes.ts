// URL scheme + JSON-LD builders for the inner pages (one place, so links never drift).
// Scheme (docs/research/reference-sites/00-keif-structure-luxury-analysis.md §6.3):
//   /sharqiya/{city}/  ·  /diyafa/{service}/  ·  /tajhizat/{group}/  ·  /munasabat/{occasion}/
import { SITE } from './site';
import { CITY_LL } from './maps';
import type { Faq } from '../data/types';

export const U = {
  home: '/',
  cities: '/sharqiya/',
  city: (s: string) => `/sharqiya/${s}/`,
  services: '/diyafa/',
  service: (s: string) => `/diyafa/${s}/`,
  equipment: '/tajhizat/',
  equip: (s: string) => `/tajhizat/${s}/`,
  occasions: '/munasabat/',
  occasion: (s: string) => `/munasabat/${s}/`,
  drinks: '/mashroobat/',
  works: '/portfolio/',
  about: '/about/',
  contact: '/contact/',
  privacy: '/privacy/',
  links: '/links/',
} as const;

export type Crumb = { name: string; href: string };
export const HOME_CRUMB: Crumb = { name: 'الرئيسية', href: '/' };

const abs = (p: string) => new URL(p, SITE.url).href;

export const IMAGE_RIGHTS = {
  creator: { '@type': 'Organization', name: SITE.name },
  creditText: `${SITE.name} — المنطقة الشرقية`,
  copyrightNotice: `© ${SITE.name}. جميع الحقوق محفوظة.`,
  license: `${SITE.url}/privacy/#image-rights`,
  acquireLicensePage: `${SITE.url}/contact/`,
} as const;

export const imageObjectLd = (o: {
  url: string;
  id?: string;
  name?: string;
  caption?: string;
  description?: string;
  width?: number;
  height?: number;
}) => {
  const fullUrl = abs(o.url);
  return {
    '@type': 'ImageObject',
    ...(o.id ? { '@id': o.id } : {}),
    url: fullUrl,
    contentUrl: fullUrl,
    ...(o.name ? { name: o.name } : {}),
    ...(o.caption ? { caption: o.caption } : {}),
    ...(o.description ? { description: o.description } : {}),
    ...(o.width ? { width: o.width } : {}),
    ...(o.height ? { height: o.height } : {}),
    ...IMAGE_RIGHTS,
  };
};

export const crumbsLd = (c: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: c.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: abs(x.href) })),
});

export const faqLd = (faqs: Faq[]) =>
  faqs.length
    ? { '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
    : null;

export const serviceLd = (o: { name: string; desc: string; path: string; areas: string[]; type?: string }) => ({
  '@type': 'Service',
  name: o.name,
  description: o.desc,
  serviceType: o.type ?? o.name,
  url: abs(o.path),
  provider: { '@id': `${SITE.url}/#business` },
  areaServed: o.areas.map((n) => ({ '@type': 'City', name: n })),
});

/** Straight-line distance (km) between two city slugs, haversine on WGS84 centres. */
export const km = (a: string, b = 'dammam') => {
  const p = CITY_LL[a], q = CITY_LL[b];
  if (!p || !q) return 0;
  const r = Math.PI / 180, dLat = (q[1] - p[1]) * r, dLon = (q[0] - p[0]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(p[1] * r) * Math.cos(q[1] * r) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)));
};

/** WhatsApp message prefilled with the page topic (+ رجال/نساء, the core of the client's business). */
export const waMsg = (topic: string, city?: string) =>
  `السلام عليكم، أبي أستفسر عن «${topic}» من طيف الضيافة.\nالمدينة/الحي: ${city ?? ''}\nالتاريخ: \nعدد الضيوف التقريبي: \nرجال / نساء: `;

/** H1 of a search landing page = its search phrase (title without the brand) — owner r9: indexable, no poetry. */
export const kw = (title: string) => title.split(' | ')[0].trim();
