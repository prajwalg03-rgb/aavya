# Aavya

A phone app for daily devotion and pooja kits. This first version has the 2027 festival calendar for Karnataka, with a matching kit for each festival.

It is built with Expo (React Native and TypeScript), so the same code runs on Android, iPhone and the web.

## Run it

```
npm install
npm start
```

Scan the code with Expo Go on a phone, or press `w` for the browser.

## Where things are

- `src/data/festivals.ts`: festival names, dates, tithis and sources
- `src/data/kits.ts`: kit contents and prices, all placeholders for now
- `src/data/release.ts`: two switches that remove the "not checked" notes from the app
- `docs/dates-2027.md`: the sheet to give a priest for checking
- `src/app`: the two screens

## Change a date or a kit

Edit the file in `src/data`, then run:

```
npm run generate
npm test
```

`generate` refreshes the tithi times and the checking sheet. `test` recalculates the tithi in Bengaluru for each lunar festival and fails if a date does not match. `npm run lint` and `npm run typecheck` check the code.

## Before customers see it

1. Have a priest check `docs/dates-2027.md` and the Kannada names in the app, then set `DATES_CHECKED_BY_PRIEST` to `true`.
2. Replace the placeholder kits and prices, then set `PRICES_ARE_FINAL` to `true`.
