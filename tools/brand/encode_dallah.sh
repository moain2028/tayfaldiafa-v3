#!/usr/bin/env bash
# Re-encode the dallah alpha clip for the web.
# Output: stacked-alpha H.264 (colour premultiplied on top, alpha mask below),
# composited client-side by src/scripts/alpha-video.ts (WebGL). Works on iOS/Safari
# where VP9-alpha is not rendered, and is ~58% smaller than the VP9-alpha source.
set -euo pipefail
SRC=${1:-assets/video/dallah-pour-alpha.webm}
OUT=site/public/video
W=440; H=632
TMP=$(mktemp -d)
ffmpeg -v error -y -c:v libvpx-vp9 -i "$SRC" -pix_fmt rgba -f rawvideo -an "$TMP/rgba.raw"
ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s ${W}x${H} -r 24 -i "$TMP/rgba.raw" \
  -filter_complex "[0:v]format=rgba,split[a][b];[a]premultiply=inplace=1,format=rgb24[c];[b]alphaextract,format=gray,format=rgb24[m];[c][m]vstack,format=yuv420p[v]" \
  -map "[v]" -c:v libx264 -preset veryslow -crf 30 -tune film -profile:v high -movflags +faststart -an "$OUT/dallah-pour.mp4"
ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s ${W}x${H} -i "$TMP/rgba.raw" -frames:v 1 "$TMP/poster.png"
python3 -c "
from PIL import Image
im=Image.open('$TMP/poster.png')
im.save('$OUT/dallah-poster.webp','WEBP',quality=78,method=6)
im.save('$OUT/dallah-poster.avif','AVIF',quality=58,speed=2)"
rm -rf "$TMP"; ls -la "$OUT"
