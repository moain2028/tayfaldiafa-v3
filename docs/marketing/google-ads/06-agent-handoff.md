# 6) تعليمات الوكيل المنفّذ (إدخال الحملة)

> **القواعد:** كل شيء **موقوف (Paused)** · لا تغيّر النصوص (مفحوصة لحدود Google ولهجة المنطقة) · لا تلمس حساب «كيف الضيافة» ولا حملاته · لا تشغّل أي حملة قبل موافقة المالك وتفعيل التحويلات.

## الطريقة أ — Google Ads Editor (موصى بها)
1. نزّل Google Ads Editor وسجّل بحساب له صلاحية Admin على حساب طيف.
2. **Account → Import → From file / Paste text** بالترتيب:
   `1-campaigns.csv` → `2-locations.csv` → `3-ad-groups.csv` → `4-keywords.csv` → `5-negative-keywords.csv` → `6-responsive-search-ads.csv`.
3. الإضافات من `7` إلى `10` على مستوى الحساب (Shared library / Assets).
4. القائمة السلبية المشتركة: Shared library → Negative keyword lists → «طيف | سلبية مشتركة» → ألصق الكلمات من `5-negative-keywords.csv` (الصفوف بدون حملة) → اربطها بكل الحملات.
5. Check changes ← **Post** ← تأكد أن كل الحملات Paused.
> رؤوس الأعمدة بصيغة Editor الإنجليزية، وإذا اعترض Editor على عمود (مثل الأعمدة المرجعية «Avg monthly searches» و«Note») احذفه قبل اللصق — لم تُختبر الملفات على Editor نفسه.

## الطريقة ب — Google Ads API
- `campaign.json` فيه كل شيء منظّم: الحملات (ميزانية بالريال، حد النقرة، اللغات، الموقع `geoTargetConstants/20989`)، المجموعات، الكلمات ونوع التطابق، RSA، السلبيات، الإضافات.
- الترتيب: `campaignBudgets` → `campaigns` (status PAUSED, network: search only, `geoTargetTypeSetting.positiveGeoTargetType = PRESENCE`) → `campaignCriteria` (location 20989 + language 1019 و1000 + السلبيات) → `adGroups` → `adGroupCriteria` (keywords) → `adGroupAds` (responsiveSearchAd) → `sharedSets` + `campaignSharedSets` → `assets` + `customerAssets`.
- اللغات: العربية `languageConstants/1019`، الإنجليزية `languageConstants/1000`.
- المبالغ بالـ micros: 40 ريال = `40000000`.
- الصور: ارفعها كـ `ImageAsset` واربطها بـ `customerAssets` (fieldType `AD_IMAGE`)، والشعار `BUSINESS_LOGO` + اسم النشاط `BUSINESS_NAME`.

## بعد الإدخال
1. أرسل للمالك لقطة لقائمة الحملات (كلها Paused) ورقم الحساب.
2. نفّذ [04-tracking.md](04-tracking.md).
3. لا تشغيل إلا بعد اكتمال قائمة [05](05-launch-and-optimization.md).
