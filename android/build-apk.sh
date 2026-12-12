#!/bin/bash
set -e
D=$(cd "$(dirname "$0")" && pwd); M=$D/app/src/main; B=${BUILD_DIR:-/tmp/build}; AJ=${ANDROID_JAR:-/tmp/sdk/platforms/android-34/android.jar}
rm -rf $B; mkdir -p $B/res $B/gen $B/classes $B/dex
aapt2 compile --dir $M/res -o $B/res/res.zip
aapt2 link -o $B/base.apk -I $AJ --manifest $M/AndroidManifest.xml -A $M/assets --java $B/gen --auto-add-overlay \
  -0 html -0 js -0 json -0 css --min-sdk-version 24 --target-sdk-version 34 --version-code ${VC:-1} --version-name ${VN:-1.0} $B/res/res.zip
javac -nowarn --release 8 -cp $AJ -d $B/classes $(find $M/java $B/gen -name '*.java') 2>&1 | grep -v "warning: \[options\]" || true
dalvik-exchange --dex --min-sdk-version=24 --output=$B/dex/classes.dex $B/classes
cp $B/base.apk $B/unaligned.apk
(cd $B/dex && zip -q -j ../unaligned.apk classes.dex)
zipalign -f -p 4 $B/unaligned.apk $B/aligned.apk
KS=${KEYSTORE:-$D/debug.keystore}
[ -f $KS ] || keytool -genkeypair -keystore $KS -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Treino MM Debug" >/dev/null 2>&1
apksigner sign --ks $KS --ks-pass pass:android --key-pass pass:android --ks-key-alias androiddebugkey --out $B/app.apk $B/aligned.apk
apksigner verify -v $B/app.apk | head -4
ls -la $B/app.apk
