# What comes from the game

The repository of the game is private, and this one is public. So the website can't read anything there by itself. Somebody with access to both brings it over:

| What | How | When |
| --- | --- | --- |
| the change log | `python3 tools/take_change_log.py <folder of the game>` | with every new version |
| the flights, `images/flights/` | `tools/scenes/record_flights.sh` in the game, see the `README.md` beside it | when the game has visibly changed |
| the pictures, `images/scenes/` | `tools/store/take_pictures.sh` in the game: pictures 4, 5, 6 and 8 in English, made 1440 × 900 as `letter`, `sea`, `builder` and `badges` | the same |
| the icon, `images/icon.webp` and `images/favicon.png` | the large one of the Mac app, 480 and 192 pixels wide | when it changes |

**One list for two places:** `tools/scenes/scenes.json` in the game says which places are shown, from where, at which time of day and in which weather. The website plays the whole flight, and the App Store shows one moment of it. Change a scene there, never here, so that both stay alike.

**Afterwards:** look at every flight on the page from its beginning to its end and back, run both tests, and publish as [publishing.md](publishing.md) says.
