#!/usr/bin/env bash
# Capture docs/demo.gif — a 5-8s loop of Thread in action.
#
# Storyboard (rehearse once, then record):
#   1. http://localhost:3000 login as admin / admin123
#   2. Admin Panel: sanitization -> none, Update
#   3. Create Thread: title "xss", content with a script/alert payload
#   4. Thread list loads, alert fires. Hold 1s. Stop recording.
#
# TODO(maintainer): NOT verified on your machine. Screen capture is
# OS/display-specific; check the ffmpeg input below for your platform,
# record a test clip, and confirm no desktop notifications, real
# credentials, or personal data are visible before committing the GIF.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p docs
SECONDS_TO_RECORD="${1:-8}"
RAW="$(mktemp -t thread-demo-XXXXXX.mp4)"

case "$(uname -s)" in
  Darwin)
    # List devices first: ffmpeg -f avfoundation -list_devices true -i ""
    # TODO: set the screen device index for your Mac.
    ffmpeg -y -f avfoundation -framerate 15 -i "1:none" -t "$SECONDS_TO_RECORD" "$RAW"
    ;;
  Linux)
    # X11 only. On Wayland, record with your compositor's tool / OBS
    # instead and convert the file with the palette step below.
    # TODO: adjust -video_size / display offset to your browser window.
    ffmpeg -y -f x11grab -framerate 15 -video_size 1280x800 -i "${DISPLAY:-:0.0}" -t "$SECONDS_TO_RECORD" "$RAW"
    ;;
  *)
    echo "Unsupported OS for this script; record with OBS/your OS tool," >&2
    echo "then convert: ffmpeg -i in.mp4 -vf 'fps=12,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse' docs/demo.gif" >&2
    exit 1
    ;;
esac

ffmpeg -y -i "$RAW" \
  -vf "fps=12,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" \
  docs/demo.gif
rm -f "$RAW"
echo "Wrote docs/demo.gif — now uncomment the image placeholder in README.md."
