// نماذج المحتوى — كل نصوص الموقع تُكتب في ملفات البيانات هذه، والقوالب تقرأ منها فقط.
export type Faq = { q: string; a: string };
export type Seo = { title: string; desc: string; h1: string };

export type City = {
  slug: string;            // لاتيني قصير: dammam
  name: string;            // الدمام
  nameEn: string;
  tier: 1 | 2;             // 1 = مدينة رئيسية (صفحة مفصّلة)، 2 = مدينة أصغر
  seo: Seo;
  lede: string;            // سطران: إجابة مباشرة لمن يبحث
  local: string[];         // 2-4 فقرات محلية حقيقية خاصة بالمدينة (لا تُنسخ لمدينة أخرى)
  districts: string[];     // أحياء معروفة (الرئيسية 8-12، الصغيرة 0-6)
  venues: string[];        // أنواع أماكن المناسبات الشائعة هناك (استراحات، قاعات، مخيمات…) أو معالم عامة
  occasions: string[];     // slugs من OCCASIONS الأكثر شيوعاً في المدينة
  faqs: Faq[];             // 3-5 أسئلة خاصة بالمدينة
  nearby: string[];        // slugs مدن قريبة
};

export type ServiceGroup = 'men' | 'women' | 'rukn' | 'extra';
export type Service = {
  slug: string; group: ServiceGroup; name: string; short: string; seo: Seo;
  lede: string; intro: string[];
  includes: string[];
  roles?: { name: string; desc: string }[];
  arrangements: { title: string; desc: string }[];  // ترتيبات حسب حجم/نوع المناسبة
  faqs: Faq[];
  keywords: string[];      // صيغ البحث الشائعة (قهوجيين، قهوجين، صبابين قهوه…)
  image: string;           // مفتاح صورة من IMAGES
};

export type EquipGroup = {
  slug: string; name: string; short: string; seo: Seo; lede: string; intro: string[];
  items: { name: string; desc: string; noPhoto?: boolean }[];
  pairsWith: string[];     // slugs خدمات/تجهيزات تُطلب معها
  faqs: Faq[]; keywords: string[]; image: string;
};

export type Occasion = {
  slug: string; name: string; short: string; season: string; featured: boolean;
  seo: Seo; lede: string; intro: string[];
  needs: { staff: string; rukn: string; equip: string };
  tips: string[]; faqs: Faq[]; image: string;
};

export type Drink = { name: string; desc: string; cat: 'signature' | 'hot' | 'cold' | 'classic' };
