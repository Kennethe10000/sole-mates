# Sole Mates: project state

Couples games app. Two phones, one turn at a time, played over text. Everything is pixel art.
Static site, no build step, no server of our own. Live at https://kennethe10000.github.io/sole-mates/ (GitHub Pages, main branch).

## How it works
- `index.html` holds the whole app: scene, sprites, music, games.
- A turn lives in the link after `#`: `game-seed-name0-sock0-name1-sock1-data`. See `pack` / `unpack`.
- `BASE` stays empty here, so turn links use whatever address the page is on.
- Songs are generated in code: `SONGS` lists them, `STY` holds the drum, bass and lead patterns.
  Add new songs at the END of `SONGS` only, because turn links store a song by its position.
- Live play: Tap Together shows a 5 letter code. PeerJS (`peerjs.min.js`, v1.5.4) connects the two phones directly,
  using the free PeerJS cloud server to find each other. The host is the left side and picks the song.
  Phones compare clocks (ping/pong), then start at the same moment. Each tap is sent as an offset from the beat,
  so internet lag does not affect the score. Code is in the `N` object. Text turns still work as before.
- Solo play: "Play a bot" in the Tap Together lobby. The bot is always the right side. `BOT` holds each skill's miss chance and
  timing spread, `botHit` rolls one note. `G.bot` is the skill during a bot round and null otherwise; `stop()` clears it.
- `sw.js` is network first, so pushes show up on the next open.

## Games
| # | Game | Status |
|---|---|---|
| 1 | Tap Together (tap to the beat) | Built: live play by code, turns by text, or solo against a bot. Live play needs a test on two real phones |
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
