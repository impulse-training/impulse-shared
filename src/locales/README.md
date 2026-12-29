# Shared copy

The words the phone app and the Mac app both show. One file per language, named
by its language code. English is the source and the fallback.

- `strings`: keys are the same in every file. `{name}` is filled in by the app.
- `one`: which counts take the `_one` form: `n = 1` (English, Spanish, German)
  or `n < 2` (French, Brazilian Portuguese). Languages with more forms than two
  need this extended first.
- **Only what's shown is translated.** Text saved to Firestore or read by the
  coach stays English, so don't use these strings for either.

To add a language: copy `en.json` to e.g. `es.json`, translate it, and add it to
`catalogs` in `index.ts`. The tests fail if a key or a `{placeholder}` is
missing. A language is offered only once its file is complete.

To ship a change: phone, `pack-and-update.sh --only native`; Mac,
`scripts/sync-locales.sh <this checkout>` in impulse-mac.
