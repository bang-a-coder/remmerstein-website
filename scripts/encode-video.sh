#!/usr/bin/env bash
# Encodes the homepage hero video. Run on clozet, where ffmpeg lives.
# Output stays out of git and ships with the site from static/media. It is cached for a year,
# so give the files new names when the video changes.
#
# Cloudflare serves files up to 25 MiB and ignores Range requests, which Safari needs for plain video files.
# So Safari gets HLS, small segments it fetches whole, and everyone else gets a single file.
#
#   hls/hero.m3u8        Safari and other native HLS players, 1080p or 720p as bandwidth allows
#   hls/hero-720.m3u8    the same, 720p only, for phones
#   hero-1080.av1.mp4    Chrome, Firefox, Edge. Fixed bitrate to stay under 25 MiB
#   hero-720.h264.mp4    everything else
set -euo pipefail

SOURCE="$1"
OUT="$2"
mkdir -p "$OUT"
cd "$(mktemp -d)"

rm -rf "$OUT/hls"
ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an \
  -filter_complex "[0:v]split=2[full][small];[small]scale=-2:720[s720]" -map "[full]" -map "[s720]" \
  -c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -g 120 -keyint_min 120 -sc_threshold 0 \
  -crf:v:0 23 -maxrate:v:0 5M -bufsize:v:0 10M -level:v:0 4.0 -crf:v:1 24 -maxrate:v:1 2M -bufsize:v:1 4M -level:v:1 3.1 \
  -f hls -hls_time 4 -hls_playlist_type vod -hls_segment_type fmp4 -hls_flags independent_segments \
  -master_pl_name hero.m3u8 -var_stream_map "v:0,name:1080 v:1,name:720" \
  -hls_segment_filename "$OUT/hls/%v/%03d.m4s" "$OUT/hls/%v/index.m3u8"
{ echo "#EXTM3U"; echo "#EXT-X-VERSION:7"; grep -A1 "RESOLUTION=1280x720" "$OUT/hls/hero.m3u8"; } > "$OUT/hls/hero-720.m3u8"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -c:v libsvtav1 -preset 5 -b:v 2250k -g 120 \
  -pix_fmt yuv420p -pass 1 -f null /dev/null
ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -c:v libsvtav1 -preset 5 -b:v 2250k -g 120 \
  -pix_fmt yuv420p -pass 2 -movflags +faststart "$OUT/hero-1080.av1.mp4"

ffmpeg -y -hide_banner -loglevel error -i "$SOURCE" -an -vf scale=-2:720 -c:v libx264 -preset slow -crf 24 \
  -maxrate 2M -bufsize 4M -pix_fmt yuv420p -movflags +faststart "$OUT/hero-720.h264.mp4"
