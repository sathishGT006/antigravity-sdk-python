# AAHRA Version 2

A mobile-first AAHRA customer-app prototype built with Vite + Capacitor.

## What is included
- Responsive customer catalogue for chutneys and AAHRA Little Bites snack concepts
- Product cards, add-to-cart, quantity changes, remove item and cart totals
- Checkout form validation and local demo confirmation
- AAHRA logo/app icon asset and branded splash header
- Android-ready Capacitor configuration

## Important limitations
This is a front-end prototype. It does **not** send orders to the business, store orders in a shared database, process UPI/card payments, calculate delivery, or provide live tracking/admin inventory. Do not accept real customer orders until a secure backend and payment/order workflow are connected.
Product descriptions, sample prices, images, recipes, allergens, nutrition and shelf-life details are placeholders and must be verified. Fresh chutneys require validated shelf-life and temperature controls. Confirm FSSAI and local business requirements before selling.

## Build on Windows
1. Install Node.js LTS and Android Studio (with Android SDK).
2. Extract this ZIP to a simple path such as `C:\AAHRA_V2`.
3. Open Command Prompt in that folder.
4. Run:
   ```bat
   npm install
   npm run build
   npx cap add android
   npx cap sync android
   npx cap open android
   ```
   If `android` already exists, skip `npx cap add android` and run `npx cap sync android`.
5. In Android Studio, wait for Gradle sync. Choose JDK 21 if prompted.
6. Select **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
7. Android Studio will show a notification with **locate**. The debug APK is normally at:
   `android\app\build\outputs\apk\debug\app-debug.apk`

## Updating after editing
Run `npm run build` and `npx cap sync android`, then build the APK again.

## Branding
App name: AAHRA
Tagline: Good food. Better mornings.
Palette: Forest green #193D31, cream #F5EBD4, turmeric #D9A441, terracotta #B96745.
