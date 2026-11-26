# Advent Calendar

A personal, luxury-styled advent calendar: 24 doors that unlock one per day from 1–24 December 2026.

## Run it locally

Open `index.html` in a browser, or serve it:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Features

- 24 doors in a shuffled layout with 3D opening animations
- Doors unlock strictly by date (Dec 1–24) and stay open after Christmas
- Notes, trivia and journal prompts with a writing space (answers are saved on the device)
- Progress saved in the browser (localStorage)
- Gold dust, confetti on Christmas Eve, and a mobile-friendly layout

## Customise

- `days.js` — the content behind each door, plus `CONFIG` (names)
- `style.css` — colours and the gold-foil gradient in the `:root` block
- `script.js` — `YEAR` sets which December the calendar is for

## Deploy

Hosted as a static site on Netlify — drag the folder onto your site's Deploys page to update.
