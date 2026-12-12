// REAL Tayf Al-Diafa photography — ONE canonical file per photo (src/assets/photos/works/wNNN.webp).
// Every named slot below points at a work photo instead of keeping a second internal copy, so the same
// picture can never ship twice under two names (round 11: internal duplicates removed).
// Provenance, original file names and Arabic alt text: src/assets/photos/SOURCES.json
const mods = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/works/*.webp', { eager: true });
export const W: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(mods).map(([p, m]) => [p.split('/').pop()!.replace('.webp', ''), m.default])
);
const w = (id: string): ImageMetadata => {
  const m = W[id];
  if (!m) throw new Error(`missing photo ${id}`);
  return m;
};

// Slot → the most luxurious, clearest real photo for that role (best first, round 11 priority audit).
export const IMG = {
  'staff-men': w('w002'),        // اثنا عشر قهوجياً خلف الطاولات الذهبية
  'staff-women': w('w021'),      // صبّابتان بالزي الرمادي وقفازات بيضاء
  'staff-women-2': w('w124'),
  'event-wedding': w('w115'),    // قاعة الزواج بالثريات (msg-30859)
  'event-majlis': w('w080'),     // المجلس الخارجي العلوي (msg-31946)
  'event-corporate': w('w051'),
  'event-tent': w('w095'),
  rukn: w('w001'),               // ركن الضيافة الذهبي العريض
  coffee: w('w087'),             // صف الدلال الذهبية (بدل لقطة المطبخ)
  dates: w('w023'),
  teeb: w('w071'),               // مبخرتان يتصاعد منهما البخور
  uniform: w('w008'),
  'equip-jalsat': w('w284'),     // جلسة خارجية كبرى تحت عقود الإنارة
  'equip-lights': w('w254'),     // شلالات الإنارة على الفيلا (msg-32727)
  'equip-tent': w('w152'),       // بيت الشعر الأسود ببطانة السدو ليلاً (msg-32683)
  'equip-chairs': w('w255'),     // مقاعد VIP البيضاء وقت الغروب (msg-32514)
  'equip-tables': w('w285'),
  'equip-carpet': w('w249'),
  'equip-barriers': w('w266'),   // جلسة شعبية بالفرو والمباخر النحاسية
  'equip-heater': w('w247'),     // الدفايات الهرمية المشتعلة ليلاً (msg-31938)
  'equip-audio': w('w157'),      // خيمة فعاليات مجهزة للفقرات والصوت
  tea: w('w093'),
  sahlab: w('w132'),
  mojito: w('w223'),
  cappuccino: w('w030'),
  'uni-vest': w('w099'),
  'uni-bisht': w('w072'),
  'uni-wine': w('w020'),
} as const;

/** One distinct real photo per item on /mashroobat/ (all from works/, zero repetition). */
export const DRINK_IMG: Record<string, ImageMetadata> = {
  'القهوة السعودية': w('w087'),
  'الشاي': w('w093'),
  'الشاي بالنعناع': w('w067'),
  'سحلب': w('w132'),
  'كابتشينو': w('w052'),
  'موهيتو': w('w223'),
  'هوت شوكلت': w('w147'),
  'زنجبيل': w('w086'),
  'كرك': w('w131'),
  'كركديه': w('w202'),
  'يانسون': w('w158'),
  'شمر': w('w172'),
  'عصير أناناس طازج': w('w096'),
  'عصائر طازجة': w('w145'),
  'مشروبات ترحيبية ملوّنة': w('w068'),
  'تمور': w('w193'),
  'تمر محشي بالفستق': w('w259'),
  'حلا': w('w091'),
  'معمول وتمور مشكّلة': w('w046'),
  'معجنات': w('w219'),
  'بقلاوة': w('w130'),
  'شوكولاتة': w('w045'),
};

export type ImgKey = keyof typeof IMG;
