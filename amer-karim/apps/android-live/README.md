# Eng Amer Karim: Android app for the live site

Capacitor wrapper that opens https://eng-amer-karim.vercel.app (same content, no separate design).
If the phone is offline it shows `www/offline.html`. App icon: the site profile photo.

Build debug: `npx cap sync android && cd android && ./gradlew assembleDebug`
The release key belongs to Amer and never goes in this repo.
