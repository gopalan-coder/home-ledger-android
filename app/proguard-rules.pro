# Add project specific ProGuard rules here.
-keepclassmembers class com.homeledger.app.MainActivity$AndroidBridge {
    @android.webkit.JavascriptInterface <methods>;
}
