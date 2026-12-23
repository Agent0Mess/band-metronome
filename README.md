# Band Metronome

A metronome web app for our band. It runs in the browser on phones, tablets and computers, and it works offline.

## Use it

- **Web link:** https://agent0mess.github.io/band-metronome/. After the first visit it also opens without internet.
- **Home Screen:** on an iPhone or iPad, tap Share, then "Add to Home Screen". On Android, use "Add to Home screen" in the browser menu. Do this before you save presets, because the Home Screen app can keep its own separate settings.
- **Single file:** `standalone/Band Metronome.html` runs on a computer without a web address. iPhones and iPads need the web link.

Settings and presets stay on each player's device. "Save backup" and "Load backup" move them to another device or version.

## Change it

Edit `src/metronome.html`, then run `python3 build.py`. It needs Python 3 and nothing else.

| File | What it is |
| --- | --- |
| `src/metronome.html` | The whole app: sounds, timing engine, settings and interface |
| `src/fonts.css` | The embedded lettering |
| `build.py` | Builds the two versions below |
| `index.html` | Hosted version, built |
| `standalone/Band Metronome.html` | Single file to share, built |
| `sw.js`, `manifest.webmanifest`, icons | Offline use and the Home Screen icon |

MIDI files don't belong in this repository, because it is public. `.gitignore` leaves them out.

## Next steps

- [x] Metronome
- [ ] Practice mode with our songs, sections and tempos
- [ ] MIDI import with instruments, sections and loops

Lettering: TeX Gyre Heros by GUST e-foundry, GUST Font License.
