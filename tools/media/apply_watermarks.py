#!/usr/bin/env python3
"""
Tayf Al-Diafa — Original Archive & Luxury Center-Axis Gold Watermark Pipeline.
- Keeps 100% clean, unwatermarked originals in originals/works/
- Preserves full original framing (never force-crops subjects; only trims explicitly configured dead margins)
- Places the radiant gold Tayf Al-Diafa emblem on the horizontal center axis (un-croppable)
  with vertical placement tailored per photo (below faces on people/team shots, center on setups/products).

Usage:
  python3 tools/media/apply_watermarks.py --init-originals   # First run: backs up clean works/ -> originals/works/ then applies watermarks
  python3 tools/media/apply_watermarks.py                    # Subsequent runs: regenerates site/src/assets/photos/works/ from originals/works/
"""
from __future__ import annotations
import argparse
import json
import re
import shutil
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter, ImageStat

ROOT = Path(__file__).resolve().parents[2]
ORIG_DIR = ROOT / "originals" / "works"
WORKS_DIR = ROOT / "site" / "src" / "assets" / "photos" / "works"
LOGO_PATH = ROOT / "tools" / "media" / "emblem_gold_master.png"
MAP_PATH = ROOT / "tools" / "media" / "watermark-map.json"
GALLERY_TS = ROOT / "site" / "src" / "lib" / "gallery.ts"

PEOPLE_RE = re.compile(
    r"(قهوجي|قهوجية|قهوجيين|قهوجيات|صباب|صبابين|صبابات|مباشر|مباشرين|مباشرات|فريق|طاقم|زي|ثوب|دقلة|صديري|بشت|شماغ|حزام|عملاء|تقديم|استقبال|ضيوف|عريس|شاي|صينية بيد)",
    re.U,
)
PEOPLE_NAME_RE = re.compile(
    r"(qahwaji|staff|team|uniform|server|daglah|vest|pouring|lineup|w289)",
    re.I,
)

# Only explicitly verified dead-margin trims (never cut real subjects)
EXPLICIT_OVERRIDES: dict[str, dict] = {
    "vip-hall-hospitality-team-lineup.webp": {
        "crop": [0.0, 0.10, 1.0, 0.90],
        "y_frac": 0.92,
        "width_frac": 0.33,
    },
    "qahwajiin-men-team-gold-hall.webp": {
        "y_frac": 0.85,
        "width_frac": 0.28,
    },
    "w076.webp": {
        "y_frac": 0.68,
        "width_frac": 0.34,
    },
    "w289.webp": {
        "y_frac": 0.84,
        "width_frac": 0.30,
    },
    "black-gold-daglah-exhibition-uniform.webp": {
        "y_frac": 0.84,
        "width_frac": 0.32,
    },
}


def load_gallery_people_ids() -> set[str]:
    people_ids: set[str] = set()
    if not GALLERY_TS.exists():
        return people_ids
    txt = GALLERY_TS.read_text(encoding="utf-8")
    for m in re.finditer(r"\{\s*id:\s*'([^']+)'[^}]*cat:\s*'([^']+)'[^}]*b:\s*\"([^\"]+)\"[^}]*s:\s*\"([^\"]+)\"", txt):
        gid, cat, b, s = m.groups()
        if cat in ("men", "women", "uniform") or PEOPLE_RE.search(b) or PEOPLE_RE.search(s):
            people_ids.add(gid)
    return people_ids


def build_default_map(src_dir: Path) -> dict[str, dict]:
    people_ids = load_gallery_people_ids()
    existing: dict[str, dict] = {}
    if MAP_PATH.exists():
        existing = json.loads(MAP_PATH.read_text(encoding="utf-8"))

    wmap: dict[str, dict] = {}
    for p in sorted(src_dir.glob("*.webp")):
        name = p.name
        stem = p.stem
        if name in existing:
            wmap[name] = existing[name]
            continue
        if name in EXPLICIT_OVERRIDES:
            wmap[name] = dict(EXPLICIT_OVERRIDES[name])
            continue

        is_people = (stem in people_ids) or bool(PEOPLE_NAME_RE.search(stem))
        if is_people:
            # Lower-center keeps faces & heads 100% clear while protecting the heart of the photo
            wmap[name] = {"y_frac": 0.82, "width_frac": 0.31}
        else:
            # Non-people setups (sofas, tents, chairs, tables, coffee, oud): centered anti-theft seal
            wmap[name] = {"y_frac": 0.52, "width_frac": 0.33}
    return wmap


def load_gold_logo() -> Image.Image:
    im = Image.open(LOGO_PATH).convert("RGBA")
    im = im.crop(im.getbbox())
    r, g, b, a = im.split()
    rgb = ImageEnhance.Brightness(Image.merge("RGB", (r, g, b))).enhance(1.08)
    rgb = ImageEnhance.Contrast(rgb).enhance(1.08)
    return Image.merge("RGBA", (*rgb.split(), a))


def process_one(src: Path, dst: Path, cfg: dict, logo_gold: Image.Image) -> None:
    im = Image.open(src).convert("RGB")
    w, h = im.size

    # Optional explicit dead-margin trim only when specified
    if "crop" in cfg and cfg["crop"]:
        lf, tf, rf, bf = cfg["crop"]
        im = im.crop((int(w * lf), int(h * tf), int(w * rf), int(h * bf)))
        w, h = im.size

    # Subtle luxury polish (keeps natural colors faithful)
    im = ImageEnhance.Contrast(im).enhance(1.04)
    im = ImageEnhance.Color(im).enhance(1.03)
    im = ImageEnhance.Sharpness(im).enhance(1.05)

    # Center-axis gold watermark (un-croppable horizontally)
    wf = float(cfg.get("width_frac", 0.32))
    yf = float(cfg.get("y_frac", 0.52))
    base_op = float(cfg.get("opacity", 1.0))

    lw = max(110, int(round(min(w * wf, h * 0.36))))
    lh = int(round(lw * (logo_gold.height / logo_gold.width)))
    x = (w - lw) // 2
    y = int(round((h - lh) * yf))
    y = max(12, min(h - lh - 12, y))

    crop_bright = ImageStat.Stat(im.convert("L").crop((x, y, x + lw, y + lh))).mean[0]
    op = min(1.0, base_op)
    sh_a = 0.75 if crop_bright > 145 else 0.58

    wm = logo_gold.resize((lw, lh), Image.Resampling.LANCZOS)
    alpha = wm.getchannel("A")

    sh = Image.new("RGBA", (lw + 28, lh + 28), (0, 0, 0, 0))
    sh_mask = alpha.point(lambda p: int(p * sh_a))
    sh.paste((8, 6, 10, 255), (14, 15), sh_mask)
    sh = sh.filter(ImageFilter.GaussianBlur(radius=max(4, lw // 34)))

    r2, g2, b2, a2 = wm.split()
    a2 = a2.point(lambda p: int(p * op))
    wm_soft = Image.merge("RGBA", (r2, g2, b2, a2))

    base = im.convert("RGBA")
    base.alpha_composite(sh, (x - 14, y - 14))
    base.alpha_composite(wm_soft, (x, y))
    out = base.convert("RGB")
    out.save(dst, format="WEBP", quality=86, method=4)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--init-originals", action="store_true", help="Copy clean works/ to originals/works/ if not yet archived")
    args = parser.parse_args()

    if args.init_originals:
        ORIG_DIR.mkdir(parents=True, exist_ok=True)
        copied = 0
        for p in sorted(WORKS_DIR.glob("*.webp")):
            target = ORIG_DIR / p.name
            if not target.exists():
                shutil.copy2(p, target)
                copied += 1
        print(f"[init-originals] Archived {copied} clean original photos into {ORIG_DIR.relative_to(ROOT)}")

    if not ORIG_DIR.exists():
        raise SystemExit("originals/works/ not found. Run with --init-originals first.")

    wmap = build_default_map(ORIG_DIR)
    MAP_PATH.write_text(json.dumps(wmap, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    logo_gold = load_gold_logo()
    count = 0
    for name, cfg in sorted(wmap.items()):
        src = ORIG_DIR / name
        if not src.exists():
            continue
        process_one(src, WORKS_DIR / name, cfg, logo_gold)
        count += 1
    print(f"[apply_watermarks] Processed {count} display photos into {WORKS_DIR.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
