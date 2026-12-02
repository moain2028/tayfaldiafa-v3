export const SITE = {
  name: 'طيف الضيافة',
  nameEn: 'TAYF AL-DIAFA',
  url: 'https://tayfaldiafa.com',
  phone: '0535412040',
  phoneIntl: '966535412040',
  since: 2017,
} as const;

export const WA_DEFAULT =
  'السلام عليكم، أبي أستفسر عن خدمات طيف الضيافة.\nنوع المناسبة: \nالمدينة: \nالتاريخ: \nعدد الضيوف التقريبي: ';

export const waLink = (text: string = WA_DEFAULT) =>
  `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:+${SITE.phoneIntl}`;
