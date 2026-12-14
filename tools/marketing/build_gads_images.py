#!/usr/bin/env python3
"""Crop Google Ads image assets from the CLEAN originals (originals/works/) — no watermark/overlay text,
per Google image-asset policy (no overlaid logos/text/buttons). Focus = manual per-photo vertical hint (OpenCV Haar used only if available); every crop reviewed on a contact sheet.
Sizes: landscape 1.91:1 (target 1200x628), square 1:1 (target 1200x1200), portrait 4:5 (target 960x1200).
Never upscales beyond source; checks Google minimums (600x314 / 300x300 / 480x600).
Usage: python3 tools/marketing/build_gads_images.py <out_dir>"""
import os, sys, json, cv2
from PIL import Image
ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
SRC = os.path.join(ROOT, 'originals', 'works')
# id, Arabic description, best use, vertical focus hint (0..1) when no face found
PICKS = [
 ('saudi-coffee-rukn-gold-illuminated', 'ركن ضيافة سعودية ذهبي مضاء بالدلال', 'ركن ضيافة / شركات', .5),
 ('qahwajiin-men-team-gold-hall', 'فريق قهوجيين بالزي الموحد في قاعة', 'قهوجيين / زواجات', .45),
 ('qahwaji-team-dammam-gold-tables', 'فريق قهوجيين خلف طاولات ذهبية', 'قهوجيين / الدمام', .45),
 ('hospitality-staff-grey-daglah-dallah', 'طاقم ضيافة بالدقلة الرمادية والدلال', 'قهوجيين / عام', .45),
 ('saudi-hospitality-uniform-black-embroidered', 'صف قهوجيين بالزي الأسود المطرز', 'قهوجيين / زواجات', .45),
 ('qahwajiyat-women-team-grey-uniform', 'قهوجيات بالزي الرمادي يقدمن القهوة', 'قهوجيات / نسائي', .45),
 ('qahwajiyat-beige-uniform-gold-dallah', 'قهوجيات بالزي البيج والدلال الذهبية', 'قهوجيات / نسائي', .5),
 ('wedding-hall-crystal-hospitality-team', 'طاقم ضيافة في قاعة زواج بالثريات', 'زواجات', .55),
 ('royal-event-tent-chandeliers-vip-chairs', 'خيمة مناسبات بالثريات وكراسي VIP', 'تأجير خيام', .5),
 ('european-white-event-tents-night', 'خيام أوروبية بيضاء مضاءة ليلاً', 'تأجير خيام', .5),
 ('beit-shaar-sadu-lined-night-tent', 'بيت شعر مبطن بالسدو ليلاً', 'خيام / مخيمات الشتاء', .5),
 ('outdoor-majlis-blue-carpet-lights', 'جلسة خارجية بالزل الأزرق والإنارة', 'تأجير جلسات', .5),
 ('traditional-saudi-heritage-rukn-sadu', 'ركن تراثي بالسدو والدلال', 'ركن / مخيمات', .5),
 ('vip-white-event-chairs-sunset', 'صفوف كراسي VIP بيضاء وقت الغروب', 'تأجير كراسي', .55),
 ('safwa-golden-saudi-dallah-row', 'صف دلال سعودية ذهبية', 'عام / علامة', .5),
 ('saudi-coffee-golden-dallah-mabkhara', 'دلال ذهبية ومبخرة', 'عام / عزاء', .5),
 ('gold-tray-dates-sweets-hospitality', 'صينية تمر وحلا ذهبية', 'ضيافة / كوفي بريك', .5),
 ('pyramid-patio-heaters-night-aisle', 'دفايات هرم على ممر ليلي', 'دفايات / مخيمات', .5),
]
SIZES = {'landscape': (1200, 628, 600, 314), 'square': (1200, 1200, 300, 300), 'portrait': (960, 1200, 480, 600)}
try:
    casc = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
except AttributeError:  # OpenCV 5 headless has no Haar cascades -> use the manual focus hint per photo (verified on a contact sheet)
    casc = None

def focus(path, hint):
    if casc is None: return .5, hint, 0
    img = cv2.imread(path) if not path.endswith('.webp') else cv2.cvtColor(__import__('numpy').array(Image.open(path).convert('RGB')), cv2.COLOR_RGB2BGR)
    h, w = img.shape[:2]
    faces = casc.detectMultiScale(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), 1.1, 6, minSize=(max(24, w // 40),) * 2)
    if len(faces):
        xs = [x + fw / 2 for x, y, fw, fh in faces]; ys = [y + fh / 2 for x, y, fw, fh in faces]
        top = min(y for x, y, fw, fh in faces); bot = max(y + fh for x, y, fw, fh in faces)
        return sum(xs) / len(xs) / w, min(.6, (top + (bot - top) * .5) / h + .12), len(faces)  # keep faces in upper-middle
    return .5, hint, 0

def crop(im, ratio, fx, fy):
    W, H = im.size
    if W / H > ratio: cw, ch = int(H * ratio), H
    else: cw, ch = W, int(W / ratio)
    x = min(max(0, int(fx * W - cw / 2)), W - cw); y = min(max(0, int(fy * H - ch / 2)), H - ch)
    return im.crop((x, y, x + cw, y + ch))

def main(out):
    man = []
    for i, (n, ar, use, hint) in enumerate(PICKS, 1):
        p = os.path.join(SRC, n + '.webp'); im = Image.open(p).convert('RGB')
        fx, fy, nf = focus(p, hint)
        for kind, (tw, th, mw, mh) in SIZES.items():
            c = crop(im, tw / th, fx, fy)
            s = min(1.0, tw / c.width)
            c = c.resize((round(c.width * s), round(c.height * s)), Image.LANCZOS) if s < 1 else c
            ok = c.width >= mw and c.height >= mh
            d = os.path.join(out, kind); os.makedirs(d, exist_ok=True)
            fn = f'{i:02d}-{n}-{kind}.jpg'
            if ok: c.save(os.path.join(d, fn), quality=88, optimize=True, progressive=True)
            man.append(dict(file=f'{kind}/{fn}' if ok else None, source=f'originals/works/{n}.webp', kind=kind, size=f'{c.width}x{c.height}',
                            meets_min=ok, faces=nf, description_ar=ar, use=use))
    json.dump(man, open(os.path.join(out, 'images-manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    bad = [m for m in man if not m['meets_min']]
    print(f'images={sum(1 for m in man if m["file"])} skipped(below min)={len(bad)}', [b['source'] + ':' + b['kind'] + ' ' + b['size'] for b in bad])

if __name__ == '__main__': main(sys.argv[1] if len(sys.argv) > 1 else 'out-images')
