export const SITE = {
  name: 'طيف الضيافة',
  nameEn: 'TAYF AL-DIAFA',
  url: 'https://tayfaldiafa.com',
  phone: '0535412040',
  phoneIntl: '966535412040',
  email: 'info@tayfaldiafa.com',
  since: 2017,
} as const;

export const WA_DEFAULT =
  'السلام عليكم، أبي أستفسر عن خدمات طيف الضيافة.\nنوع المناسبة: \nالمدينة: \nالتاريخ: \nعدد الضيوف التقريبي: ';

export const waLink = (text: string = WA_DEFAULT) =>
  `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:+${SITE.phoneIntl}`;

/** Official email (Cloudflare Email Routing → Gmail; replies go out as info@ — docs/guides/email-setup-guide.md). */
export const mailLink = `mailto:${SITE.email}?subject=${encodeURIComponent('استفسار عن خدمات طيف الضيافة')}`;

/** Social accounts — one handle everywhere, same as the domain (owner round 9). Create them with this exact handle. */
export const HANDLE = 'tayfaldiafa';
export const SOCIAL = [
  { k: 'insta', name: 'إنستقرام', href: `https://instagram.com/${HANDLE}` },
  { k: 'snap', name: 'سناب شات', href: `https://snapchat.com/add/${HANDLE}` },
  { k: 'x', name: 'إكس', href: `https://x.com/${HANDLE}` },
  { k: 'tiktok', name: 'تيك توك', href: `https://tiktok.com/@${HANDLE}` },
] as const;
