# Gracious Cutz Mobile App

A cross-platform Expo starter for Android, iOS and web, using a black-and-gold Gracious Cutz design.

## Included in this starter
- Home screen and service list
- Booking request form
- Booking lookup by phone number
- Staff sign-in screen and booking status controls
- Supabase database schema

## Important launch note
This is a working starter, not yet a production-ready public booking service. Before launch, tighten Supabase Row Level Security: customer booking lookup must be restricted to the booking owner, and admin access must use a staff allow-list or server-side role. Do not expose a Supabase service-role key in the app. Add rate limiting / CAPTCHA and validate booking dates and opening hours server-side.

## What you need
- A computer for the easiest build workflow, or an Android phone with a browser-based development environment
- A free Expo account
- A Supabase project

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Add your Supabase project URL and anon key.
6. Run `npx expo start`.
7. Press `w` for web, or scan the QR code with Expo Go on Android.

## Connect Supabase
1. Create a project at https://supabase.com.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings > API, copy the Project URL and anon/public key.
4. Put them in `.env` as `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
5. In Supabase Authentication, create the staff login user for testing.
6. Never put the service-role key in this app.

## Build for Android
Use Expo Application Services (EAS) after configuring your Expo account:
- `npx eas-cli build:configure`
- `npx eas-cli build --platform android`

## Before public release
- Add secure customer accounts and booking ownership.
- Restrict staff/admin access to approved staff accounts only.
- Add a proper date/time picker and prevent double-booking.
- Configure shop availability, holidays, service durations and prices.
- Add privacy policy, terms, data deletion and customer support details.
- Test on real Android and iPhone devices.
