# Aavya

A phone app for daily devotion and pooja kits. It opens on a Gita verse for the day, chosen for the reader's life stage, in Kannada, Hindi or English. The second tab has the Panchanga for any day in a chosen city, with the 2027 festival calendar for Karnataka inside it and a matching kit for each festival.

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
- `src/data/verses.ts`: Gita meanings and daily lines, ten verses for each life stage
- `src/data/gita-sanskrit.json`: the Sanskrit of those verses, in Devanagari
- `src/data/strings.ts`: the verse screen's labels in the three languages
- `src/data/panchangaStrings.ts`: tithi, nakshatra, yoga, karana and month names in the three languages
- `src/data/places.ts`: the cities a reader can choose
- `src/lib/panchanga.ts`: works out the Panchanga on the phone, with no internet
- `src/data/release.ts`: four switches that remove the "not checked" notes from the app
- `docs/dates-2027.md`: the sheet to give a priest for checking
- `docs/gita-verses.md`: the sheet for checking the verses and meanings
- `src/app`: the screens

## Change a date, a kit or a verse

Edit the file in `src/data`, then run:

```
npm run generate
npm test
```

`generate` refreshes the tithi times and both checking sheets. `test` recalculates the tithi in Bengaluru for each lunar festival and fails if a date does not match. `npm run lint` and `npm run typecheck` check the code.

## Before customers see it

1. Have a priest check `docs/dates-2027.md` and the Kannada names in the app, then set `DATES_CHECKED_BY_PRIEST` to `true`.
2. Replace the placeholder kits and prices, then set `PRICES_ARE_FINAL` to `true`.
3. Have a scholar or priest who reads all three languages check `docs/gita-verses.md`, then set `VERSES_CHECKED` to `true`.
4. Have a priest compare a few days of the Panchanga with a printed one and read its names in all three languages, then set `PANCHANGA_CHECKED` to `true`.
