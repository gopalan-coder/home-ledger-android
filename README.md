# Home Ledger (Android App)

Android Studio project wrapping **Home Ledger** in a native WebView app with a Liquid Glass UI, adaptive launcher icon, Supabase cross-device cloud sync, built-in offline AI Manager (natural-language entry, auto-categorization, month-end forecast, and budget insights), secure-context storage (`localStorage` + Web Crypto), light/dark theme support, and Android month-end reminder notifications.

## Project Structure
- `app/src/main/assets/index.html` — Home Ledger web app with Supabase auth & cross-device sync
- `app/src/main/assets/android-bridge.js` — Native Android `Notification` bridge
- `app/src/main/java/com/homeledger/app/MainActivity.kt` — WebView host using `WebViewAssetLoader` (`https://appassets.androidplatform.net/assets/index.html`)
- `app/src/main/res/` — Adaptive launcher icons (`ic_launcher`, `ic_launcher_round`), notification icon, and DayNight themes

## Build
Open `home-ledger-android` in Android Studio or build from the command line:

```bat
gradlew.bat assembleDebug
```

The debug APK is generated at `app/build/outputs/apk/debug/app-debug.apk`.
