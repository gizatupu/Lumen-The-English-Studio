#!/usr/bin/env bash
# Builds Lumen.apk from the web app without Gradle: aapt2 + javac + d8 + zipalign + apksigner.
# Requires a JDK 17 and an Android SDK with platform 34 and build-tools 34.0.0.
#   JAVA_HOME=/path/to/jdk ANDROID_HOME=/path/to/sdk ./android/build.sh [debug|release]
set -euo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(dirname "$HERE")"
MODE="${1:-debug}"

JAVA_HOME="${JAVA_HOME:-/workspace/tools/jdk-17.0.21.1+2}"
ANDROID_HOME="${ANDROID_HOME:-/workspace/tools/android-sdk}"
BUILD_TOOLS="${BUILD_TOOLS:-$ANDROID_HOME/build-tools/34.0.0}"
ANDROID_JAR="$ANDROID_HOME/platforms/android-34/android.jar"
export PATH="$JAVA_HOME/bin:$PATH"

BUILD="$HERE/build"
WWW="$HERE/assets/www"
OUT="$ROOT/Lumen.apk"

echo "==> staging web app into assets/www"
rm -rf "$WWW" "$BUILD"
mkdir -p "$WWW" "$BUILD/classes" "$BUILD/dex"
cp "$ROOT/index.html" "$WWW/"
cp -r "$ROOT/assets" "$ROOT/data" "$WWW/"

echo "==> rendering icons"
python3 "$HERE/make_icons.py" > /dev/null

echo "==> compiling resources"
"$BUILD_TOOLS/aapt2" compile --dir "$HERE/res" -o "$BUILD/res.zip"

echo "==> linking resources and assets"
"$BUILD_TOOLS/aapt2" link \
  -o "$BUILD/unsigned.apk" \
  -I "$ANDROID_JAR" \
  --manifest "$HERE/AndroidManifest.xml" \
  -A "$HERE/assets" \
  --min-sdk-version 21 \
  --target-sdk-version 34 \
  --auto-add-overlay \
  "$BUILD/res.zip"

echo "==> compiling java"
find "$HERE/java" -name '*.java' > "$BUILD/sources.txt"
javac -source 8 -target 8 -nowarn -bootclasspath "$ANDROID_JAR" -d "$BUILD/classes" @"$BUILD/sources.txt" 2>&1 | grep -v 'bootstrap class path' || true

echo "==> dexing"
find "$BUILD/classes" -name '*.class' > "$BUILD/classes.txt"
"$BUILD_TOOLS/d8" --lib "$ANDROID_JAR" --min-api 21 --output "$BUILD/dex" $(cat "$BUILD/classes.txt")

echo "==> packaging"
python3 - "$BUILD/unsigned.apk" "$BUILD/dex/classes.dex" "$BUILD/packed.apk" <<'PY'
import shutil, sys, zipfile
src, dex, dst = sys.argv[1], sys.argv[2], sys.argv[3]
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        zout.writestr(item, zin.read(item.filename))
    zout.write(dex, "classes.dex")
PY

echo "==> aligning"
"$BUILD_TOOLS/zipalign" -f -p 4 "$BUILD/packed.apk" "$BUILD/aligned.apk"

if [ "$MODE" = "release" ] && [ -f "$HERE/lumen-release.jks" ]; then
  KS="$HERE/lumen-release.jks"
  PASS="${LUMEN_STORE_PASS:-lumen-studio}"
else
  KS="$HERE/lumen-debug.jks"
  PASS="lumen-studio"
  if [ ! -f "$KS" ]; then
    echo "==> creating signing key"
    keytool -genkeypair -v -keystore "$KS" -storepass "$PASS" -keypass "$PASS" \
      -alias lumen -keyalg RSA -keysize 2048 -validity 10950 \
      -dname "CN=Lumen Studio, OU=English, O=Lumen, L=Internet, C=US" > /dev/null 2>&1
  fi
fi

echo "==> signing"
"$BUILD_TOOLS/apksigner" sign --ks "$KS" --ks-pass "pass:$PASS" --key-pass "pass:$PASS" \
  --ks-key-alias lumen --out "$OUT" "$BUILD/aligned.apk"
"$BUILD_TOOLS/apksigner" verify --print-certs "$OUT" | head -4

echo
echo "built: $OUT ($(du -h "$OUT" | cut -f1))"
