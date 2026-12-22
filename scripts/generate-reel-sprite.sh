#!/bin/sh
set -eu
# 16 seconds at 6 fps, 8 columns and 12 rows; update metadata if the edit changes.
ffmpeg -nostdin -y -v error -i public/optimized/showreel-audio.mp4 -vf 'fps=6,scale=160:90,tile=8x12' -frames:v 1 -q:v 4 public/media/reel-sprite.jpg
