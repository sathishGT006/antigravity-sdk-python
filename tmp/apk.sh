set -e
cd /home/claude; rm -rf apk; mkdir -p apk/{src/com/aahra/app,classes,assets,res/values}
cd apk; P=/home/claude/p/AAHRA_V2A
cp -r $P/dist/. assets/; cp -r $P/android/app/src/main/res/mipmap-* $P/android/app/src/main/res/drawable* res/
cp $P/android/app/src/main/res/values/ic_launcher_background.xml res/values/; rm -rf res/drawable-v24
python3 - <<'PY'
import re
h=open('assets/index.html').read()
tag=re.search(r'<script[^>]*src="([^"]+)"[^>]*></script>',h)
h=h.replace(tag.group(0),'').replace('</body>',f'<script src="{tag.group(1)}"></script></body>').replace(' crossorigin','')
open('assets/index.html','w').write(h)
PY
cat > res/values/styles.xml <<'X'
<resources><style name="T" parent="android:Theme.Material.Light.NoActionBar"><item name="android:windowBackground">@color/bg</item><item name="android:statusBarColor">@color/bg</item></style><color name="bg">#0E3A28</color></resources>
X
cat > AndroidManifest.xml <<'X'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="com.aahra.app" android:versionCode="7" android:versionName="7.0">
<uses-sdk android:minSdkVersion="26" android:targetSdkVersion="34"/>
<application android:label="AAHRA" android:icon="@mipmap/ic_launcher" android:theme="@style/T">
<activity android:name=".MainActivity" android:exported="true" android:configChanges="orientation|screenSize|keyboardHidden" android:windowSoftInputMode="adjustResize">
<intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LAUNCHER"/></intent-filter></activity></application></manifest>
X
cat > src/com/aahra/app/MainActivity.java <<'X'
package com.aahra.app;
import android.app.Activity;import android.content.Intent;import android.net.Uri;import android.os.Bundle;import android.webkit.*;
public class MainActivity extends Activity{
 WebView w;
 protected void onCreate(Bundle b){super.onCreate(b);w=new WebView(this);WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(true);
  w.setWebViewClient(new WebViewClient(){public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){Uri u=r.getUrl();if("file".equals(u.getScheme()))return false;try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception e){}return true;}});
  setContentView(w);w.loadUrl("file:///android_asset/index.html");}
 public void onBackPressed(){if(w.canGoBack())w.goBack();else super.onBackPressed();}
}
X
J=/usr/lib/android-sdk/platforms/android-23/android.jar
javac --release 8 -cp $J -d classes src/com/aahra/app/*.java 2>&1 | grep -v warning || true
dalvik-exchange --dex --min-sdk-version=26 --output=classes.dex classes
aapt package -f -M AndroidManifest.xml -S res -A assets -I $J -F u.apk
zip -q u.apk classes.dex
zipalign -f -p 4 u.apk al.apk
K=$P/android/app/aahra-debug.keystore
apksigner sign --ks $K --ks-pass pass:android --key-pass pass:android --out /mnt/user-data/outputs/AAHRA_v7.apk al.apk
apksigner verify /mnt/user-data/outputs/AAHRA_v7.apk && echo SIGNED
aapt dump badging /mnt/user-data/outputs/AAHRA_v7.apk | head -8
rm -f /mnt/user-data/outputs/AAHRA_v7.apk.idsig; ls -lh /mnt/user-data/outputs/AAHRA_v7.apk
