# Sole Mates: project state

Couples games app. Two phones, one turn at a time, played over text. Everything is pixel art.
Static site, no build step, no server. Hosted on GitHub Pages, added to the iPhone Home Screen.

## How it works
- `index.html` holds the whole app: scene, sprites, music, games.
- A turn lives in the link after `#`: `game-seed-name0-sock0-name1-sock1-data`. See `pack` / `unpack`.
- `BASE` stays empty here, so turn links use whatever address the page is on.
- `sw.js` is network first, so pushes show up on the next open.

## Games
| # | Game | Status |
|---|---|---|
| 1 | Tap Together (tap to the beat) | Built, needs a real iPhone timing test |
| 2 | Bowling | Not started |
| 3 | Pan flipping | Not started |
| 4 | Race car racing | Not started |
| 5 | Draw and guess the word | Not started |
| 6 | Drinking game for 2 | Not started (idea: sips or dares, for App Store rules) |
| 7 | Push-up pacer | Not started |

Extras built early, keep or cut: Button Drop, Same Brain, Know Me.

## Next
1. Test game 1 on a real iPhone. 2. Settle the theme. 3. Pick the next game.

## Rules
- One screenshot per significant change in `docs/screenshots/`, logged in `session_notes.md`.
- Original art and music only.
