# Session log

## 2026-12-28: Play a bot
- **What:** Tap Together has a "Play a bot" button under the code box. Pick a skill (Chill, Good, Pro) and a song, and the bot plays the right side with its own mistakes. Ends on the normal results screen.
- **Why:** play solo when nobody else is around.
- **Files:** `index.html`, `CLAUDE.md`
- **Tested:** full round at each skill at 393x852 on a desktop browser with automated taps, plus a text turn, its reply and a live round. Not on a real iPhone.
- **Screenshot:** `docs/screenshots/2026-12-28-play-a-bot.png`

## 2026-12-28: Live play with a 5 letter code
- **What:** Tap Together now opens a room with a 5 letter code. The other person types it in (or opens the link) and both play the same song at the same time.
- **Why:** two people synced up at once, not only taking turns.
- **Files:** `index.html`, `peerjs.min.js` (new), `CLAUDE.md`
- **Screenshot:** `docs/screenshots/2026-12-28-live-play.png`

## 2026-12-28: Five new songs
- **What:** added Dryer Dembow (reggaeton), Missing Sock (trap), Neon Thread (synthwave), Dos Medias (bachata) and Button Bounce (8-bit). Two-column song list, loading message, volume leveling on every song.
- **Why:** more choice in Tap Together.
- **Files:** `index.html`, `CLAUDE.md`
- **Screenshot:** `docs/screenshots/2026-12-28-new-songs.png`

## 2026-12-28: First installable version
- **What:** packaged the app for the iPhone Home Screen: icon, full screen, offline cache, notch spacing.
- **Why:** get game 1 onto a real phone.
- **Files:** `index.html`, `manifest.webmanifest`, `sw.js`, `icon-*.png`, `CLAUDE.md`
- **Screenshot:** `docs/screenshots/2026-12-28-first-version.png`
