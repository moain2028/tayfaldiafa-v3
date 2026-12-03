#!/usr/bin/env python3
"""Pre-render the desert relief texture for the coverage map.

Replaces a live SVG feTurbulence+feDiffuseLighting filter (re-rasterised on
every repaint, costly on phones) with a static ~20 KB WebP. Fractal value
noise -> hillshade lit from the north-west -> grayscale (blended soft-light). Output matches KSA_VIEW (400x330.1) at 0.8x (soft texture, scaled smoothly).
Usage: python3 tools/map/build_relief.py
"""
import numpy as np
from PIL import Image

W, H = 320, 264
rng = np.random.default_rng(7)

def octave(cells):
    g = rng.random((cells + 1, int(cells * H / W) + 2))
    img = Image.fromarray((g * 255).astype(np.uint8).T, 'L').resize((W, H), Image.BICUBIC)
    return np.asarray(img, dtype=np.float32) / 255

z = sum(octave(c) * a for c, a in [(10, 1), (22, .5), (48, .22)])
# dune ridges: stretched, angled ripples typical of the Rub' al Khali / Dahna
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
z += .18 * np.sin((xx * .6 + yy * .8) / 5.5 + octave(6) * 6)
gy, gx = np.gradient(z * 26)
az, el = np.radians(315), np.radians(45)
shade = np.sin(el) + np.cos(el) * (np.cos(az) * -gx + np.sin(az) * gy)
shade = shade / np.sqrt(1 + gx**2 + gy**2)
s = np.clip((shade - shade.mean()) / (3 * shade.std()), -1, 1)
# grayscale hillshade centred on mid-grey; composited with mix-blend-mode
# soft-light so it only modulates the map fill (no alpha channel -> tiny file)
g = np.clip(128 + s * 110, 0, 255).astype(np.uint8)
Image.fromarray(g, 'L').convert('RGB').save('site/public/map/relief.webp', 'WEBP', quality=55, method=6)
print('ok')
