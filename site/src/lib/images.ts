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
  'staff-men': w('qahwajiin-men-team-gold-hall'),        // اثنا عشر قهوجياً خلف الطاولات الذهبية
  'staff-women': w('qahwajiyat-women-team-grey-uniform'),      // صبّابتان بالزي الرمادي وقفازات بيضاء
  'staff-women-2': w('qahwajiyat-cappuccino-chocolate-tray'),
  'event-wedding': w('wedding-hall-crystal-hospitality-team'),    // قاعة الزواج بالثريات (msg-30859)
  'event-majlis': w('outdoor-majlis-blue-carpet-lights'),     // المجلس الخارجي العلوي (msg-31946)
  'event-corporate': w('dhahran-corporate-dates-hospitality'),
  'event-tent': w('european-white-event-tents-night'),
  rukn: w('saudi-coffee-rukn-gold-illuminated'),               // ركن الضيافة الذهبي العريض
  coffee: w('saudi-coffee-golden-dallah-mabkhara'),             // صف الدلال الذهبية (بدل لقطة المطبخ)
  dates: w('gold-tray-dates-sweets-hospitality'),
  teeb: w('oud-incense-mabkhara-floral-table'),               // مبخرتان يتصاعد منهما البخور
  uniform: w('saudi-hospitality-uniform-black-embroidered'),
  'equip-jalsat': w('outdoor-sadu-jalsat-string-lights'),     // جلسة خارجية كبرى تحت عقود الإنارة
  'equip-lights': w('villa-facade-golden-waterfall-lights'),     // شلالات الإنارة على الفيلا (msg-32727)
  'equip-tent': w('beit-shaar-sadu-lined-night-tent'),       // بيت الشعر الأسود ببطانة السدو ليلاً (msg-32683)
  'equip-chairs': w('vip-white-event-chairs-sunset'),     // مقاعد VIP البيضاء وقت الغروب (msg-32514)
  'equip-tables': w('glass-banquet-table-gold-plates'),
  'equip-carpet': w('royal-lavender-carpet-hall-aisle'),
  'equip-barriers': w('traditional-majlis-fur-copper-mabkhara'),   // جلسة شعبية بالفرو والمباخر النحاسية
  'equip-heater': w('pyramid-patio-heaters-night-aisle'),     // الدفايات الهرمية المشتعلة ليلاً (msg-31938)
  'equip-audio': w('royal-event-tent-chandeliers-vip-chairs'),      // خيمة فعاليات مجهزة للفقرات والصوت
  tea: w('female-server-silver-tea-tray'),
  sahlab: w('hot-sahlab-pistachio-acrylic-tray'),
  mojito: w('cold-mojito-drinks-mirror-tray'),
  cappuccino: w('cappuccino-cups-silver-tray-service'),
  'uni-vest': w('male-server-embroidered-vest-tea'),
  'uni-bisht': w('hospitality-staff-grey-daglah-dallah'),
  'uni-wine': w('hospitality-team-green-gold-vest'),
} as const;

/** One distinct real photo per item on /mashroobat/ (all from works/, zero repetition). */
export const DRINK_IMG: Record<string, ImageMetadata> = {
  'القهوة السعودية': w('saudi-coffee-golden-dallah-mabkhara'),
  'الشاي': w('female-server-silver-tea-tray'),
  'الشاي بالنعناع': w('w067'),
  'سحلب': w('hot-sahlab-pistachio-acrylic-tray'),
  'كابتشينو': w('w052'),
  'موهيتو': w('cold-mojito-drinks-mirror-tray'),
  'هوت شوكلت': w('w147'),
  'زنجبيل': w('saihat-hot-tea-karak-kettles'),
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
