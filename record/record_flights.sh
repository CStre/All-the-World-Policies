#!/bin/bash
# Records the camera flights of the website from the game: bash record/record_flights.sh <copy of the game> [name of a flight ...]
# Everything about it is in record/README.md. It opens a window for some minutes, so nobody should be using the computer. Never give it
# the folder that someone plays or works in, because it adds its two files there: give it a copy.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
GAME=$(cd "$1" && pwd); shift
GODOT=${GODOT:-/Applications/Godot.app/Contents/MacOS/Godot}
FFMPEG=${FFMPEG:-ffmpeg}
TO=$HERE/../images/flights
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$TO" "$GAME/tools/website"
cp "$HERE/record_flight.gd" "$HERE/flights.json" "$GAME/tools/website/"
"$GODOT" --headless --path "$GAME" --import >/dev/null 2>&1 || true

names() { python3 -c "import json,sys; print(*[one['name'] for one in json.load(open(sys.argv[1]))])" "$HERE/flights.json"; }
about() { python3 -c "import json,sys; one=[x for x in json.load(open(sys.argv[1])) if x['name']==sys.argv[2]][0]; print(*one['stills']) if sys.argv[3]=='stills' else print(one['pictures'] if sys.argv[3]=='pictures' else 'phone' if 'phone' in one else '')" "$HERE/flights.json" "$1" "$2"; }

# record <flight> <name of the file> <size of the window> <size of the clip> <quality, where less is better> <1 for phones, or nothing> <most megabytes>
record() {
	rm -rf "$WORK/now"; mkdir "$WORK/now"
	env FLIGHT="$1" PHONE="$6" FRAMES="$WORK/now" SIZE="$3" LEVEL="${LEVEL:-highest}" OUT="$WORK/last.jpg" \
		"$GODOT" --path "$GAME" --audio-driver Dummy --fixed-fps 60 -s res://tools/website/record_flight.gd 2>&1 | grep -E "SCRIPT ERROR|Parse Error" || true
	COUNT=$(ls "$WORK/now" | wc -l)
	[ "$COUNT" -eq "$(about "$1" pictures)" ] || { echo "$2: only $COUNT pictures, nothing changed"; return 1; }
	# A window that macOS made smaller would only show in a soft clip.
	echo "$2: recorded at $("$FFMPEG" -i "$WORK/now/$(ls "$WORK/now" | head -1)" 2>&1 | grep -oE '[0-9]{3,5}x[0-9]{3,5}' | head -1), asked for $3"
	# Every sixth picture is a whole one, so the page can jump to any moment quickly. A clip that is too large is made again, a bit coarser.
	CRF=$5
	while :; do
		"$FFMPEG" -v error -y -framerate 30 -i "$WORK/now/%04d.jpg" -vf "scale=$4:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf "$CRF" \
			-g 6 -bf 0 -movflags +faststart -an "$TO/$2.mp4"
		[ "$(wc -c < "$TO/$2.mp4")" -gt $(($7 * 1000000)) ] && [ "$CRF" -lt 32 ] || break
		CRF=$((CRF + 1))
	done
	N=0
	for PART in $(about "$1" stills); do
		N=$((N + 1))
		"$FFMPEG" -v error -y -i "$WORK/now/$(printf %04d "$(python3 -c "print(round($PART * ($COUNT - 1)))")").jpg" -vf "scale=$4:flags=lanczos" -quality 82 "$TO/$2_$N.webp"
	done
	echo "$2: $(wc -c < "$TO/$2.mp4" | awk '{printf "%.1f", $1 / 1000000}') MB, quality $CRF"
}

for NAME in ${@:-$(names)}; do
	record "$NAME" "$NAME" "${BIG:-2880x1620}" 1920:1080 "${QUALITY:-25}" "" "$([ "$NAME" = dive ] && echo 9 || echo 5)"
	[ -z "$(about "$NAME" phone)" ] || record "$NAME" "${NAME}_phone" "${TALL:-1080x1920}" 720:1280 "${QUALITY:-26}" 1 4
done
