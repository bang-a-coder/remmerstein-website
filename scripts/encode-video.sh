#!/usr/bin/env bash
# Encodes the homepage hero video. Run on clozet, where ffmpeg lives.
# Output stays out of git: static/media in dev, Cloudflare in production.
#
#   hero-1080.av1.mp4    modern browsers
#   hero-1080.h264.mp4   fallback
#   hero-720.h264.mp4    fallback for phones
set -euo pipefail

SOURCE="$1"
OUT="$2"
mkdir -p "$OUT"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -c:v libsvtav1 -preset 5 -crf 50 -g 120 \
  -pix_fmt yuv420p -movflags +faststart "$OUT/hero-1080.av1.mp4"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -c:v libx264 -preset slow -crf 23 \
  -maxrate 5M -bufsize 10M -pix_fmt yuv420p -movflags +faststart "$OUT/hero-1080.h264.mp4"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -vf scale=-2:720 -c:v libx264 -preset slow -crf 24 \
  -maxrate 2M -bufsize 4M -pix_fmt yuv420p -movflags +faststart "$OUT/hero-720.h264.mp4"
