#!/bin/bash
# Records the camera flights of the website from the game: bash record/record_flights.sh <copy of the game> [name of a flight ...]
# Everything about it is in record/README.md. It opens a window for some minutes, so nobody should be using the computer. Never give it
# the folder that someone plays or works in, because it adds its two files there: give it a copy.
# RAW    a folder that keeps the pictures, so that clips can be made again from them. About 1 GB for each flight
# ONLY   "pictures" only records, and "clips" only makes the clips and stills from RAW, which opens no window
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
GAME=$(cd "$1" && pwd); shift
GODOT=${GODOT:-/Applications/Godot.app/Contents/MacOS/Godot}
FFMPEG=${FFMPEG:-ffmpeg}
TO=$HERE/../images/flights
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
RAW=${RAW:-$WORK/raw}
mkdir -p "$TO" "$RAW"

names() { python3 -c "import json,sys; print(*[one['name'] for one in json.load(open(sys.argv[1]))])" "$HERE/flights.json"; }
about() { python3 -c "import json,sys; one=[x for x in json.load(open(sys.argv[1])) if x['name']==sys.argv[2]][0]; print(*one['stills']) if sys.argv[3]=='stills' else print(one['pictures'] if sys.argv[3]=='pictures' else 'phone' if 'phone' in one else '')" "$HERE/flights.json" "$1" "$2"; }

# record <flight> <name of the file> <size of the window> <1 for phones, or nothing>
record() {
	rm -rf "$RAW/$2"; mkdir "$RAW/$2"
	env FLIGHT="$1" PHONE="$4" FRAMES="$RAW/$2" SIZE="$3" LEVEL="${LEVEL:-highest}" SET="${SET-edges=4x,trees=all}" OUT="$WORK/last.jpg" \
		"$GODOT" --path "$GAME" --audio-driver Dummy --fixed-fps 60 -s res://tools/website/record_flight.gd 2>&1 | grep -E "SCRIPT ERROR|Parse Error" || true
	# A window that macOS made smaller would only show in a soft clip.
	echo "$2: recorded at $("$FFMPEG" -i "$RAW/$2/0001.jpg" 2>&1 | grep -oE '[0-9]{3,5}x[0-9]{3,5}' | head -1), asked for $3"
}

# clip <name of the file> <size> <result> <how to encode>. Every twelfth picture is a whole one, and none waits for a later one, so that
# the page can show them in both directions. Without the words about colors, browsers would show a clip in others than its stills.
clip() {
	"$FFMPEG" -v error -y -framerate 30 -i "$RAW/$1/%04d.jpg" -vf "scale=$2:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p" "${@:4}" \
		-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -bf 0 -g 12 -movflags +faststart -an "$TO/$3.mp4"
	echo "$3: $(wc -c < "$TO/$3.mp4" | awk '{printf "%.1f", $1 / 1000000}') MB"
}

# clips <flight> <name of the file> <size of the fine clip> <size of the plain one>
clips() {
	COUNT=$(ls "$RAW/$2" | wc -l)
	[ "$COUNT" -eq "$(about "$1" pictures)" ] || { echo "$2: only $COUNT pictures, nothing changed"; return 1; }
	clip "$2" "$3" "$2_fine" -c:v libx265 -preset slow -crf "${FINE:-27}" -tag:v hvc1 -x265-params "log-level=error:keyint=12:min-keyint=12:scenecut=0:open-gop=0:bframes=0"
	clip "$2" "$4" "$2" -c:v libx264 -preset slow -crf "${PLAIN:-27}" -sc_threshold 0
	N=0
	for PART in $(about "$1" stills); do
		N=$((N + 1))
		"$FFMPEG" -v error -y -i "$RAW/$2/$(printf %04d "$(python3 -c "print(round($PART * ($COUNT - 1)))")").jpg" -vf "scale=$4:flags=lanczos" -quality 84 "$TO/$2_$N.webp"
	done
}

if [ "$ONLY" != clips ]; then
	mkdir -p "$GAME/tools/website"
	cp "$HERE/record_flight.gd" "$HERE/flights.json" "$GAME/tools/website/"
	"$GODOT" --headless --path "$GAME" --import >/dev/null 2>&1 || true
	for NAME in ${@:-$(names)}; do
		record "$NAME" "$NAME" "${BIG:-3456x1944}" ""
		[ -z "$(about "$NAME" phone)" ] || record "$NAME" "${NAME}_phone" "${TALL:-1080x1920}" 1
	done
fi
[ "$ONLY" != pictures ] || exit 0
for NAME in ${@:-$(names)}; do
	clips "$NAME" "$NAME" 2560:1440 1920:1080
	[ -z "$(about "$NAME" phone)" ] || clips "$NAME" "${NAME}_phone" 1080:1920 720:1280
done
