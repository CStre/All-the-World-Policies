# Recording the flights

The game itself is filmed here, with its own camera. `flights.json` lists the flights, `record_flight.gd` flies them inside the game, and `record_flights.sh` makes clips and stills of them in `images/flights/`.

## Again, from a newer version of the game
You need the source of the game, a Mac, Godot in the version that the game uses, Python 3, and ffmpeg with libx264 and libwebp. Without ffmpeg, `pip install imageio-ffmpeg` in a venv brings one: give its file as `FFMPEG`.

1. Copy the folder of the game. The script adds two files to it, so never use the one that someone works in.
2. `bash record/record_flights.sh <copy of the game>` records all, and with names behind it only those: `… <copy> dive rio`. Windows open and close for about an hour, so nobody should be using the Mac.
3. Look at the clips from the beginning to the end, test the page, and publish it as [docs/publishing.md](../docs/publishing.md) says.

Without a graphics card the game draws darker and very slowly. That is fine for trying out a place, and not for the website: `LEVEL=low BIG=960x540 TALL=540x960`.

## Changing a flight, or adding one
Each entry in `flights.json` has:

| Part | Means |
| --- | --- |
| `name` | the name of the files, and in `data/pages/game.json` |
| `from`, `to` | the place in the middle of the view at the start and at the end, on the game's map, which is 3600 wide. `ui/title/film/film_views.gd` in the game has the places of many cities |
| `zoom` | how close, at the start and at the end: 0.4 is the whole world, 4 a part of a continent, 150 a city |
| `pictures` | how many pictures it has. More makes scrolling finer and the file larger |
| `time` | the time of day, as a list of `[part of the flight, time]`: 0 is noon, 0.2 sunset, 0.5 midnight, 0.8 morning |
| `season` | the same for the season: 0 is spring, 1 summer, 2 autumn, 3 winter. Without it, the land looks as it does all year |
| `sky`, `clouds`, `shower`, `lights` | the same for how much of the clouds is seen, how cloudy it is, rain or snow, and northern lights |
| `names` | `true` shows the names of countries and the numbers of troops |
| `planes` | `false` leaves out planes, balloons and airships, which can fly right through the picture |
| `interface`, `click` | shows the game's own bars and boxes, and the country that is clicked |
| `home`, `empires` | the player's country, and who holds which countries, by their codes of three letters |
| `stills` | the moments, from 0 to 1, that also become pictures. Two for most flights: the first and the last. In a `flight` section, one for each of its `stops`, in their order |
| `phone` | makes an upright clip too. Inside it, `from`, `to` and `zoom` can be others. `{}` keeps them |

Then use it on the page, see [docs/content.md](../docs/content.md).

## Settings of the script
| Variable | Means |
| --- | --- |
| `GODOT`, `FFMPEG` | where the programs are |
| `BIG`, `TALL` | the window for the wide and for the upright clip, 3456 × 1944 and 1080 × 1920. The clips are 2560 × 1440 and 1080 × 1920. What is recorded larger than it is shown looks finer |
| `QUALITY` | of the clip, to begin with: 23 is finer and larger, 28 coarser and smaller. A clip that is larger than the script allows for it is made again a bit coarser |
| `SET` | settings of the game, by their names in `app/settings/settings.gd`. If left out, the smoothest edges and all trees |
| `LEVEL` | the game's level of graphics, `highest` if left out |

**If a new version of the game breaks it:** `record_flight.gd` builds on `tools/check/take_picture.gd` of the game, and uses its camera, hours, seasons and sky. Look there for what has a new name.
