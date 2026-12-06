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

Open it on your phone at https://wittysailor-blip.github.io/iko-sakura/ (also at https://iko-sakura.vercel.app) (add it to the Home Screen for full screen).

## Credits
- Sakura model: "[Updated] 桜 ソメイヨシノ Sakura Cherry Blossom CC0" by ffish.asia / floraZia.com on Sketchfab (CC0), reduced to ~53k triangles.
- Bark texture: "Sakura Bark" from Poly Haven (CC0).
- Wind: Open-Meteo current-weather API.
- Rendering: three.js (MIT). Icons: Lucide (ISC). Type: system font, Inter fallback (SIL OFL).
- Sounds (Wikimedia Commons, trimmed, filtered and re-encoded):
  - "Forest ambience (Gravity Sound)" and "Rustling leaves (Gravity Sound)" by Gravity Sound, CC BY 4.0 —
    https://commons.wikimedia.org/wiki/File:Forest_ambience_(Gravity_Sound).wav ,
    https://commons.wikimedia.org/wiki/File:Rustling_leaves_(Gravity_Sound).wav
  - "Bourne woods windy 2020-05-05 0757" by Robert EA Harvey, CC BY-SA 4.0 — https://commons.wikimedia.org/wiki/File:Bourne_woods_windy_2020-05-05_0757.mp3
  - "Uguisu5707" and "Uguisu5740 cu" (Japanese bush warbler) by nnn (ja.wikipedia), CC BY 2.1 JP —
    https://commons.wikimedia.org/wiki/File:Uguisu5707.ogg , https://commons.wikimedia.org/wiki/File:Uguisu5740_cu.ogg
  - "동박새" (Japanese white-eye), KOGL Type 1 — https://commons.wikimedia.org/wiki/File:%EB%8F%99%EB%B0%95%EC%83%88.ogg
  - "Bombus buzz" by Mysid, public domain — https://commons.wikimedia.org/wiki/File:Bombus_buzz.ogg
