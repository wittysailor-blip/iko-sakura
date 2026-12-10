# Iko · sakura home screen prototype

A phone-sized prototype of the Iko home screen: a photo-scanned Somei-yoshino branch sways in the live wind
at Ueno Park or along the Hakone Ekiden route (tap the location chip to switch). A twig crosses in front of the
big "Iko", like a lock-screen clock tucked behind the photo. Petals fall, flutter or tumble, settle on the word and
drift behind the glass chips; brush the blossoms to rustle a few loose, or swipe through the word to scatter them.
A soft field-recording soundscape (wind in trees, leaves, distant uguisu and mejiro, the odd bee) starts on the first
touch and follows the gusts; the speaker chip mutes it. The language chip switches English / 日本語.

Press "Iko" and it gives like soft jelly, then settles. Sweep through it and the letters unravel where your finger
passes, each fleck lifting off as a petal, and the rest of the word follows on its own before the app opens. The app is a small, habit-forming tracker for runners: Today (tiny daily tasks; each check sends a petal into
today's blossom), Rhythm (streaks and the last seven days per habit, with a kind "grace day" rule: a streak survives
one missed day and only ends after two in a row) and Season (a sakura calendar of the last five weeks). Tap the blue
"Iko" in the app to go back to the blossoms. The app keeps its data in the browser (localStorage) and starts with
sample history.

The sky is always light: pale blue overhead melting into blossom pink, rosier at dawn and dusk and a soft lavender at
night. Preview other times with `?hour=6.5` (any hour, 0–24).

Open it on your phone at https://wittysailor-blip.github.io/iko-sakura/ (add it to the Home Screen for full screen).

## Coming back, voice and stories
- The tree reflects how often you show up: fuller with regular days, thinner and paler after a long gap. After 7+ days away it
  zooms in on two new buds ("It's never too late to start again."). Preview with `?away=20`, or `?full` for a full tree.
- Sessions talk to you (Web Speech): start line, a nearby green place, gentle tips every few minutes ("Smile check…"),
  km splits with pace (with location), halfway and goal, each stretch by name, breathing cues, sketch/photo prompts.
  "Voice guide on/off" sits on the live screen. Speech only plays while the page is open and the screen is on.
- Ready screens for run, walk, sketch and photo walks offer places to go as chips: green spaces near you from OpenStreetMap
  (Overpass API) once you allow location ("Near me"), otherwise a few hand-picked spots near Ueno or Hakone.
- Places: Ueno Park, Hakone, and Bengaluru (Cubbon Park, Lalbagh, Sankey Tank, Ulsoor Lake). Phones set to India time start in
  Bengaluru; tap the place chip on the home screen to switch, or add `?place=blr`, `?place=ueno` or `?place=hakone` to the link.
- A walk has no clock: footprints cross the breezy grass, and a map shows the walking route to the place you picked. It glances at the whole route, then tilts into a first-person view that follows your heading (tap Overview / Re-centre to switch)
  (MapLibre + OpenFreeMap tiles, walking route from the FOSSGIS OSRM server). The voice reads the route and each turn as you reach it.
- Sketch and photo walks show only the prompt, in a little 3D scene that matches it (a bright blue sky for "Something blue"),
  a tally and Pause/Finish. Tap the prompt for the next one.
- The weather is the page's sky: 3D weather art over the sky colour behind the top of the choose screen (and behind the plant on outdoor ready screens), fading to white behind the text so it stays readable.
- After a run, walk, sketch or photo walk you're asked for a photo. It goes on your story for 24 hours (kept on this device in
  IndexedDB). The other people in the stories row are illustrated samples; real sharing needs an account system and a backend.

## Credits
- Sakura model: "[Updated] 桜 ソメイヨシノ Sakura Cherry Blossom CC0" by ffish.asia / floraZia.com on Sketchfab (CC0), reduced to ~53k triangles.
- Bark texture: "Sakura Bark" from Poly Haven (CC0).
- Wind: Open-Meteo current-weather API. Nearby places: © OpenStreetMap contributors (ODbL), via the Overpass API.
- Rendering: three.js (MIT). Maps: MapLibre GL JS (BSD-3-Clause), tiles by OpenFreeMap, © OpenMapTiles, data © OpenStreetMap contributors (ODbL); walking routes from routing.openstreetmap.de (FOSSGIS OSRM).
- 3D weather and scene art: Microsoft Fluent Emoji 3D (MIT) — https://github.com/microsoft/fluentui-emoji Icons: Lucide (ISC). Type: system font, Inter fallback (SIL OFL).
- Sounds (Wikimedia Commons, trimmed, filtered and re-encoded):
  - "Forest ambience (Gravity Sound)" and "Rustling leaves (Gravity Sound)" by Gravity Sound, CC BY 4.0 —
    https://commons.wikimedia.org/wiki/File:Forest_ambience_(Gravity_Sound).wav ,
    https://commons.wikimedia.org/wiki/File:Rustling_leaves_(Gravity_Sound).wav
  - "Bourne woods windy 2020-05-05 0757" by Robert EA Harvey, CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Bourne_woods_windy_2020-05-05_0757.mp3
  - "Uguisu5707" and "Uguisu5740 cu" (Japanese bush warbler) by nnn (ja.wikipedia), CC BY 2.1 JP —
    https://commons.wikimedia.org/wiki/File:Uguisu5707.ogg , https://commons.wikimedia.org/wiki/File:Uguisu5740_cu.ogg
  - "동박새" (Japanese white-eye), KOGL Type 1 — https://commons.wikimedia.org/wiki/File:%EB%8F%99%EB%B0%95%EC%83%88.ogg
  - "Bombus buzz" by Mysid, public domain — https://commons.wikimedia.org/wiki/File:Bombus_buzz.ogg
