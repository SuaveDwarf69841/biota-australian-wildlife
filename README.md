# Biota: Australian wildlife

A fun-fact app about the surprising ways Australian wildlife survives, with the real science behind it:
anatomy, physiology, ecology, reproduction and conservation, with original labelled diagrams,
range maps, key terms, self-test quizzes and cited sources.

## Get it on your phone
Open the **Releases** section of this repository and download the latest `Biota-vX.apk`
(Android app) or `Biota-vX-offline.html` (opens in any browser, no install).

## Project layout
- `src/shell.html`: page shell and styles
- `src/app.js`: app logic (routing, quizzes, flashcards, glossary, diagram zoom)
- `src/data/c*.js`: foundation concept lessons; `src/data/s*.js`: one file per species
- `build.js`: bundles everything into `dist/index.html`
- `android/`: a small WebView wrapper that ships `dist/index.html` as an APK
- `tools/`: map generator and phone-size QA scripts (Playwright)
- `.github/workflows/release.yml`: on every `v*` tag, builds the APK and publishes a GitHub Release

## Build locally
```
node build.js     # writes dist/index.html
```
