# Band Metronome

A metronome and practice app for our band. It runs in the browser on phones, tablets and computers, and it works offline.

## Use it

- **Web link:** https://agent0mess.github.io/band-metronome/. After the first visit it also opens without internet.
- **Home Screen:** on an iPhone or iPad, tap Share, then "Add to Home Screen". On Android, use "Add to Home screen" in the browser menu. Do this before you save presets, because the Home Screen app can keep its own separate settings.
- **Single file:** `standalone/Band Metronome.html` runs on a computer without a web address. iPhones and iPads need the web link.

On a phone the app has five places at the bottom: **Play**, **Tabs**, **Mixer**, **Tempos** and **Setup**. Tap the title at the top to choose a song or just the metronome. Wider screens show everything at once. A short tour explains the app on the first start. You can open it again under **Help** in Setup.

**Songs:** the app has the band's songs with all sections and time signatures. Play one section, several or the whole song. Try a tempo, then save it once you can play it cleanly. A tempo counts for all sections chosen for playback, and tempo changes in the score stay in proportion. Sections with the same name share one tempo. Players can change songs or add their own, which only affects their own copy.

**Instruments and tabs:** import the MuseScore file (`.mscz`) of a song to play along with the other instruments, each with on/off, solo and volume. The tab view shows frets with rhythm, and drums in standard five-line notation, both with section labels. A line moves through the notes with the sound. If it is early or late on a device, **Shift the lights** in Setup corrects it. Tap a bar to start there. While a song plays, tapping a bar jumps to it on the next beat. MIDI files work too, without tabs. The files stay on the player's device. A file that the app doesn't know becomes a new song.

Tempos, songs, scores, settings and presets stay on each player's device. "Save backup" and "Load backup" move them to another device or version.

The raccoon has hidden a few things in the app. They are not listed here.

## Change it

Edit `src/metronome.html`, then run `python3 build.py`. It needs Python 3 and nothing else.

| File | What it is |
| --- | --- |
| `src/metronome.html` | The app: sounds, timing engine, songs, settings and interface |
| `src/songs.js` | The band's songs: sections, goal tempos and bars |
| `drums-1.json` | The drum kit. Same rule as below |
| `sounds-1.json` | The instrument sounds. Give it a new number in `sw.js`, `build.py` and the app when it changes |
| `src/fonts.css` | The embedded lettering |
| `build.py` | Builds the two versions below |
| `index.html` | Hosted version, built |
| `standalone/Band Metronome.html` | Single file to share, built |
| `sw.js`, `manifest.webmanifest`, icons | Offline use and the Home Screen icon |

MuseScore and MIDI files don't belong in this repository, because it is public. `.gitignore` leaves them out.

## Next steps

- [x] Metronome
- [x] Practice mode with sections, tempos and progress
- [x] MIDI import with instruments, sections and loops
- [x] MuseScore import with tab view
- [x] New phone layout, and jumping to a bar in the tab view
- [x] Real drum samples, five-line drum notation and crunch guitars
- [ ] More songs

## Credits

- Drums: [MuldjordKit](https://freepats.zenvoid.org/Percussion/acoustic-drum-kit.html) by Lars Muldjord, FreePats version. Drum samples provided by [DrumGizmo.org](https://drumgizmo.org). [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: a selection of hits, trimmed, equalized, balanced and compressed; the splash and two toms are made from other drums of the kit at a different pitch.
- Other instrument sounds: FluidR3 GM by Frank Wen, as prepared by Benjamin Gleitzman ([midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts)) and, for the drums, Paul Rosen ([fork](https://github.com/paulrosen/midi-js-soundfonts)). [Creative Commons Attribution 3.0](https://creativecommons.org/licenses/by/3.0/us/). The app uses a selection of notes, trims their start and loops long ones. The two crunch guitars are the clean guitar played through an amp that the app calculates live.
- Lettering: TeX Gyre Heros by GUST e-foundry, GUST Font License.
