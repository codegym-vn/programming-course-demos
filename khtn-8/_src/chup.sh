#!/bin/sh
# chup.sh <slug> <query> <ra.png> [rộng=720] : chụp trang trong iframe đúng embed-height
D=$(cd "$(dirname "$0")/.." && pwd); H=$(grep -o 'embed-height" content="[0-9]*' "$D/$1/index.html" | grep -o '[0-9]*$'); W=${4:-720}
TD=$(mktemp -d); printf '<body style="margin:0;background:#ccc"><iframe src="file://%s/%s/index.html%s" style="border:0;background:#fff" width=%s height=%s></iframe>' "$D" "$1" "$2" "$W" "$H" > "$TD/w.html"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="$TD/u" --allow-file-access-from-files --enable-logging=stderr --force-device-scale-factor=1.5 --window-size=$([ $W -lt 500 ] && echo 500 || echo $W),$H --virtual-time-budget=2500 --screenshot="$3" "file://$TD/w.html" 2>&1 | grep -i "CONSOLE" ; rm -rf "$TD"
