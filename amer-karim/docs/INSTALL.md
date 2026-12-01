# Install and update

## Web / PWA (phone and computer)
Open the site in Chrome or Edge. Use "Install app" (address bar or menu) or, on Android, "Add to Home screen". The app works offline after the first visit. It updates itself: the service worker fetches new files when online and uses them on the next open.

## Android APK
- Debug build (testing): `apps/android` -> `npm run build:debug`, output `android/app/build/outputs/apk/debug/app-debug.apk`. Enable "Install unknown apps" for your file manager, then open the APK.
- Release build (final): create a keystore yourself, keep it OUT of git, then create `apps/android/android/keystore.properties` with `storeFile`, `storePassword`, `keyAlias`, `keyPassword`. Run `npm run build:release`. Back up the keystore: if it is lost, users cannot update the app.
- Update: install a newer APK over the old one (same signing key, higher versionCode). The Downloads page lists the latest APK with its SHA-256 so you can check the file.
- CI: `.github/workflows/android.yml` builds a debug APK on every pull request. A signed release job runs only when the secrets ANDROID_KEYSTORE_BASE64, KEYSTORE_PASSWORD, KEY_ALIAS and KEY_PASSWORD are set by the owner.

## Windows
1. Now: install the PWA from Edge or Chrome ("Install Eng Amer Karim"). It gets its own window and Start menu entry.
2. Desktop app: `apps/desktop` is a Tauri shell around the same web build. `.github/workflows/windows.yml` builds an `.msi`/`.exe` installer on a Windows runner. It is unsigned: Windows SmartScreen will warn ("Windows protected your PC", then "More info" and "Run anyway"). To remove the warning you need a code-signing certificate (paid, from a certificate authority, or Azure Trusted Signing). Decision and spend are yours.
3. Update: install the newer installer over the old one. In-app auto-update (Tauri updater) needs its own signing key and is not enabled yet.

## Restore / rollback
See ROLLBACK.md.
