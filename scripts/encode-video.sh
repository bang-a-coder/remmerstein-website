#!/usr/bin/env bash
# Encodes the homepage hero video. Run on clozet, where ffmpeg lives.
# Output stays out of git and ships with the site from static/media.
# Cloudflare serves files up to 25 MiB, so the 1080p files use two passes at a fixed bitrate.
#
#   hero-1080.av1.mp4    Chrome, Firefox, Edge, Safari with AV1 hardware
#   hero-1080.hevc.mp4   other Safari
#   hero-720.h264.mp4    everything else
set -euo pipefail

SOURCE="$1"
OUT="$2"
RATE=2250k
mkdir -p "$OUT"
cd "$(mktemp -d)"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -c:v libsvtav1 -preset 5 -b:v $RATE -g 120 \
  -pix_fmt yuv420p -pass 1 -f null /dev/null
ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -c:v libsvtav1 -preset 5 -b:v $RATE -g 120 \
  -pix_fmt yuv420p -pass 2 -movflags +faststart "$OUT/hero-1080.av1.mp4"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -c:v libx265 -preset slow -b:v $RATE \
  -x265-params pass=1:log-level=error -pix_fmt yuv420p -f null /dev/null
ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -c:v libx265 -preset slow -b:v $RATE \
  -x265-params pass=2:log-level=error -pix_fmt yuv420p -tag:v hvc1 -movflags +faststart "$OUT/hero-1080.hevc.mp4"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -vf scale=-2:720 -c:v libx264 -preset slow -crf 24 \
  -maxrate 2M -bufsize 4M -pix_fmt yuv420p -movflags +faststart "$OUT/hero-720.h264.mp4"
