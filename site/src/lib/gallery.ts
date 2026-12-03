// Shared photo sets used by the section modules (home + inner pages) and the portfolio page.
// Placeholder photography (generated, no faces/logos of third parties) — swap for Tayf's real photos when ready.
import { IMG } from './images';

export const CATS = { wed: 'زواجات', majlis: 'مجالس', women: 'نسائية', corp: 'شركات', camp: 'مخيمات', rukn: 'أركان وتقديمات' } as const;
export type Cat = keyof typeof CATS;
export type Shot = { img: ImageMetadata; cat: Cat; b: string; s: string; pos?: string };

export const SHOTS: Shot[] = [
  { img: IMG['event-wedding'], cat: 'wed', b: 'ليلة زواج', s: 'استقبال بالبشت والدلال' },
  { img: IMG['staff-men'], cat: 'majlis', b: 'صب القهوة على الأصول', s: 'الفنجال باليمين', pos: '50% 20%' },
  { img: IMG['event-tent'], cat: 'camp', b: 'مخيم شتوي', s: 'بيت شعر وشبة نار' },
  { img: IMG['staff-women'], cat: 'women', b: 'حفلة نسائية', s: 'طاقم نسائي محتشم', pos: '30% 30%' },
  { img: IMG['event-corporate'], cat: 'corp', b: 'فعالية شركة', s: 'ركن قهوة للضيوف' },
  { img: IMG['event-majlis'], cat: 'majlis', b: 'مجلس رجال', s: 'تبخير وقهوة' },
  { img: IMG.rukn, cat: 'rukn', b: 'ركن الضيافة', s: 'دلال وتمور ومبخرة' },
  { img: IMG['equip-jalsat'], cat: 'majlis', b: 'جلسة عربية', s: 'زل ومساند لصدر المجلس' },
  { img: IMG['equip-lights'], cat: 'wed', b: 'إضاءة حفل', s: 'عقود إنارة للممرات' },
  { img: IMG.teeb, cat: 'rukn', b: 'الطيب والعود', s: 'مبخرة الختام' },
  { img: IMG.dates, cat: 'rukn', b: 'قهوة وتمر', s: 'صينية الترحيب' },
  { img: IMG['uni-bisht'], cat: 'wed', b: 'الزي الرسمي بالبشت', s: 'لاستقبال كبار الضيوف' },
  { img: IMG.sahlab, cat: 'rukn', b: 'سحلب', s: 'لليالي الشتاء' },
  { img: IMG['uni-vest'], cat: 'majlis', b: 'ثوب وصديرية مطرزة', s: 'زي العزايم والاستراحات' },
];

export const UNIFORMS = [
  { img: IMG['uni-bisht'], b: 'الزي الرسمي بالبشت' },
  { img: IMG['uni-vest'], b: 'ثوب وصديرية مطرزة' },
  { img: IMG['uni-wine'], b: 'صديرية عنابية' },
  { img: IMG['staff-women'], b: 'الزي النسائي المحتشم' },
];

export const OFFERINGS = [
  { img: IMG.dates, t: 'قهوة سعودية وتمر' },
  { img: IMG.tea, t: 'شاي ونعناع' },
  { img: IMG.sahlab, t: 'سحلب' },
  { img: IMG.cappuccino, t: 'كابتشينو' },
  { img: IMG.mojito, t: 'موهيتو وعصائر' },
  { img: IMG.rukn, t: 'ركن الضيافة' },
  { img: IMG.teeb, t: 'بخور وطيب وعود' },
];

/** One distinct photo per featured occasion (no repeated picture in a row/grid). Others fall back to data image. */
export const OCC_IMG: Record<string, ImageMetadata> = {
  wedding: IMG['event-wedding'], milka: IMG['uni-bisht'], graduation: IMG.rukn, aza: IMG.dates,
  'ramadan-ghabga': IMG.tea, eid: IMG.teeb, 'winter-camp': IMG['event-tent'], istiraha: IMG['equip-jalsat'],
  corporate: IMG['event-corporate'], 'women-party': IMG['staff-women'], 'family-gathering': IMG['event-majlis'],
  henna: IMG['uni-wine'], 'bride-reception': IMG.cappuccino, diwaniya: IMG['staff-men'], kashta: IMG.sahlab,
  'coffee-break': IMG.cappuccino, exhibition: IMG['equip-lights'], opening: IMG.mojito,
};
