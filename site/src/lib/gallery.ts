// Shared photo sets used by the section modules (home + inner pages) and the portfolio page.
// Real Tayf photography (media repo masters, «جاهز» only).
import { IMG } from './images';

export const CATS = { wed: 'زواجات', majlis: 'مجالس', women: 'نسائية', corp: 'شركات', camp: 'مخيمات', rukn: 'أركان وتقديمات' } as const;
export type Cat = keyof typeof CATS;
export type Shot = { img: ImageMetadata; cat: Cat; b: string; s: string; pos?: string };

// r10: REAL Tayf photos from github.com/moain2028/tayf-aldiafa-media (masters, status «جاهز»; map in assets/photos/SOURCES.json)
import wFootlocker from '../assets/photos/works/w-footlocker.jpg';
import wBci from '../assets/photos/works/w-bci.jpg';
import wSar from '../assets/photos/works/w-sar.jpg';
import wAlinma from '../assets/photos/works/w-alinma.jpg';
import wNational from '../assets/photos/works/w-national.jpg';
import wWedhall from '../assets/photos/works/w-wedhall.jpg';
import wOutdoor from '../assets/photos/works/w-outdoor.jpg';
import wBuffet from '../assets/photos/works/w-buffet.jpg';
import wSweets from '../assets/photos/works/w-sweets.jpg';
import wCorner from '../assets/photos/works/w-corner.jpg';
import wCarpet from '../assets/photos/works/w-carpet.jpg';
import wRedcarpet from '../assets/photos/works/w-redcarpet.jpg';

import wKioskX from '../assets/photos/works/w-kiosk.jpg';
import wNamqX from '../assets/photos/works/w-namq.jpg';
import wQaryanX from '../assets/photos/works/w-qaryan.jpg';
import wMallX from '../assets/photos/works/w-mall.jpg';
import wTomfordX from '../assets/photos/works/w-tomford.jpg';
import wMarafiqX from '../assets/photos/works/w-marafiq.jpg';
import wAjdanX from '../assets/photos/works/w-ajdan.jpg';
import wSarstandX from '../assets/photos/works/w-sarstand.jpg';
import wAlinma2X from '../assets/photos/works/w-alinma2.jpg';
import wLongbuffetX from '../assets/photos/works/w-longbuffet.jpg';
import wNightX from '../assets/photos/works/w-night.jpg';
import wDallahsX from '../assets/photos/works/w-dallahs.jpg';
import wDispensersX from '../assets/photos/works/w-dispensers.jpg';
import wWelcomeX from '../assets/photos/works/w-welcome.jpg';

export const SHOTS: Shot[] = [
  { img: IMG['event-wedding'], cat: 'wed', b: 'طاقم الضيافة في القاعة', s: 'دلال ومباخر واستقبال' },
  { img: wWedhall, cat: 'wed', b: 'قاعة زواج', s: 'الطاقم جاهز للاستقبال' },
  { img: IMG['staff-men'], cat: 'majlis', b: 'صب القهوة على الأصول', s: 'دلة ذهبية وسديري مطرّز', pos: '50% 30%' },
  { img: wCorner, cat: 'rukn', b: 'ركن الضيافة', s: 'شاي وحلا وطاقم بالسديري' },
  { img: wNational, cat: 'corp', b: 'ضيافة اليوم الوطني', s: 'تمر وقهوة بالوشاح الأخضر' },
  { img: wSar, cat: 'corp', b: 'جناح الخطوط الحديدية SAR', s: 'ضيافة عند المدخل' },
  { img: wAlinma, cat: 'corp', b: 'عيد الإنماء', s: 'طاولة ترحيب بالدقلة' },
  { img: wBci, cat: 'corp', b: 'جناح معرض', s: 'دلة وتمر للزوار' },
  { img: wFootlocker, cat: 'corp', b: 'ضيافة داخل متجر', s: 'تمر وترامس للعملاء' },
  { img: IMG['event-corporate'], cat: 'corp', b: 'جناح معرض', s: 'طاقم بالدقلة على الكاونتر' },
  { img: wOutdoor, cat: 'camp', b: 'فعالية خارجية', s: 'طاولة سدو وضيافة للزوار' },
  { img: IMG['event-majlis'], cat: 'camp', b: 'جلسة شعبية في حديقة', s: 'سدو ودفايات' },
  { img: wBuffet, cat: 'rukn', b: 'بوفيه الحلا والتمر', s: 'صبّابان خلف البوفيه' },
  { img: wSweets, cat: 'rukn', b: 'صواني الحلا', s: 'تشكيلة مرتبة' },
  { img: IMG.rukn, cat: 'rukn', b: 'طاولة الأباريق والتمر', s: 'مخمل وذهب' },
  { img: IMG['staff-women'], cat: 'women', b: 'حفلة نسائية', s: 'مباشرة بالزي المحتشم', pos: '50% 30%' },
  { img: wRedcarpet, cat: 'wed', b: 'فرش السجاد الأحمر', s: 'أمام قاعات المناسبات' },
  { img: wCarpet, cat: 'corp', b: 'ممر افتتاح', s: 'سجاد بنفسجي وحواجز وشريط' },
  { img: wKioskX, cat: 'corp', b: 'كشك ضيافة في متجر', s: 'قهوة وتمر للعملاء' },
  { img: wNamqX, cat: 'corp', b: 'ضيافة العيد في فعالية نمق', s: 'دلة وتمر عند المدخل' },
  { img: wQaryanX, cat: 'corp', b: 'جناح مجموعة القريان', s: 'حلا وقهوة للزوار' },
  { img: wMallX, cat: 'corp', b: 'ضيافة في مجمع تجاري', s: 'دلة فضية في الممر' },
  { img: wTomfordX, cat: 'corp', b: 'ضيافة متجر Tom Ford', s: 'صبّاب بالدقلة' },
  { img: wMarafiqX, cat: 'corp', b: 'ضيافة مرافق', s: 'دلة وتمر على الكاونتر' },
  { img: wAjdanX, cat: 'corp', b: 'ضيافة أجدان', s: 'قهوة سعودية للضيوف' },
  { img: wSarstandX, cat: 'corp', b: 'جناح الخطوط الحديدية السعودية', s: 'ضيافة طوال المعرض' },
  { img: wAlinma2X, cat: 'corp', b: 'عيد الإنماء', s: 'بخور وترحيب' },
  { img: wLongbuffetX, cat: 'rukn', b: 'بوفيه ضيافة طويل', s: 'تمر وحلا ودلال' },
  { img: wNightX, cat: 'camp', b: 'صب الشاي ليلاً', s: 'جلسة خارجية' },
  { img: wDallahsX, cat: 'rukn', b: 'دلال ذهبية مصفوفة', s: 'جاهزة قبل الاستقبال' },
  { img: wDispensersX, cat: 'corp', b: 'حافظات قهوة بلوحات نجدية', s: 'ركن قهوة للمعارض' },
  { img: wWelcomeX, cat: 'rukn', b: 'طاولة ترحيب', s: 'دلال على مفرش مطرّز' },
];

export const UNIFORMS = [
  { img: IMG['uni-bisht'], b: 'الدقلة الشعبية' },
  { img: IMG['uni-vest'], b: 'ثوب وسديري مطرّز' },
  { img: IMG['uni-wine'], b: 'سديري أخضر للفعاليات' },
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
