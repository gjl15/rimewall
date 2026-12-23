# Rimewall for iOS

The game is still one HTML file. This folder wraps it in a native iOS app with
[Capacitor](https://capacitorjs.com): a WKWebView shell that loads the bundled game from the phone, so it
runs offline and starts instantly. Nothing here changes how the website works.

```
ios-app/
  build-www.js          copies the game into www/, vendors mqtt + supabase-js, bundles the fonts,
                        turns the dev-unlocks flag off
  capacitor.config.json app id, name, colours
  ios/                  the generated Xcode project (Swift Package Manager, no CocoaPods)
  resources/icon.png    1024×1024 app icon (upscaled from icon-512.png: replace with a real master)
../codemagic.yaml       cloud build: tag ios-v* → build → TestFlight
```

## What you need

- An **Apple Developer Program** membership ($99/year), in the name that will appear on the store.
- A **bundle id** registered in the developer portal. The project uses `com.rimewall.game`; change it in
  `capacitor.config.json`, `codemagic.yaml` and Xcode if you pick another.
- An app record in **App Store Connect** with that bundle id.
- To build: **either** a Mac with Xcode 26+ and Node 24+, **or** a free Codemagic account (Codemagic rents
  the Mac).

## Build on a Mac

```
cd ios-app
npm ci
npm run sync          # builds www/ from ../test and copies it into the Xcode project
npm run open          # opens Xcode
```

In Xcode: select the App target → Signing & Capabilities → your team. Run on a plugged-in iPhone with ▶.
For TestFlight: Product → Archive → Distribute App → App Store Connect.

`SRC=.. npm run sync` builds from the root `index.html` instead of `test/`. `DEV=1` keeps the dev unlocks on.

## Build in the cloud with GitHub (no Mac, no extra account)

- `ios-app` (automatic): every change to this folder is compiled on a GitHub Mac and run in an iPhone simulator.
- `ios-testflight` (by hand): signs and uploads to TestFlight. Its header lists the four secrets it needs.
- What to paste into App Store Connect is in `STORE-LISTING.md`.

## Build in the cloud with Codemagic (the other way)

1. Sign in at codemagic.io with GitHub and add this repository.
2. Teams → Integrations → App Store Connect: add an API key (App Store Connect → Users and Access →
   Integrations → Keys, role App Manager) and name the integration `rimewall-asc`.
3. Code signing identities: let Codemagic fetch or create the distribution certificate and profile for the
   bundle id.
4. Push a tag such as `ios-v0.1.0`. The `rimewall-ios` workflow builds and uploads to TestFlight.

## What the game does differently inside the app

Added to `test/index.html`, harmless on the web:

- `IN_APP` is true when running as the app; online play then loads `vendor/mqtt.min.js` and
  `vendor/supabase.min.js` from the bundle first, and version-pinned CDN copies otherwise.
- `haptic(ms)` uses the native Haptics plugin (iPhone Safari has no vibration API at all).
- A solo match pauses itself when the app goes to the background; the clock re-bases on return.
- Uncaught errors and rejected promises are recorded in the local telemetry log.

## Still to do before submitting (from the independent review, 2026-12-12)

| Priority | Item | Rough effort |
|---|---|---|
| P0 | Decide online play for 1.0: hide it (single-player + local) or move it off the public MQTT broker to an authenticated backend (Supabase Realtime is stubbed; Game Center is the other route) | 1–2 days / 2–4 weeks |
| P0 | Privacy policy URL and App Privacy answers (player names go to the room server; Google Fonts are bundled now) | 1 day |
| P0 | Strip test-build material from the store copy: drawpad, collaboration tasks, dev panels, "Test build" labels | 2–3 days |
| P0 | Trademark search for "Rimewall" | 1 day |
| P1 | Play 20-minute matches on an older iPhone (SE / 11): heat, battery, frame time | 3–5 days |
| P1 | Readability on a phone: minimum font sizes, colour-blind cues | 1–2 weeks |
| P1 | Store assets: screenshots (6.9" and 6.5"), description, keywords, support URL, age rating | 3–5 days |
| P2 | Game Center leaderboard for the Daily Gauntlet | 2–3 days |
| P2 | In-app purchases if anything is sold (element unlocks must go through StoreKit) | 1–2 weeks |

This was set up in a Linux sandbox: the Xcode project was generated and the web bundle built and tested
in Chromium, but nothing has been compiled or run on an iPhone yet. The first Mac or Codemagic build is
the real test.
