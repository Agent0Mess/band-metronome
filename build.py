"""Builds both versions of the app from src/. Run: python3 build.py

index.html                       the hosted version: works offline, can sit on the Home Screen
standalone/Band Metronome.html   one file to share, for example through Google Drive
"""
import json
from pathlib import Path

here = Path(__file__).parent
page = (here / 'src/metronome.html').read_text(encoding='utf-8')
fonts = (here / 'src/fonts.css').read_text(encoding='utf-8')
songs = (here / 'src/songs.js').read_text(encoding='utf-8')

HEAD = '<meta name="theme-color" content="#e9e9e7">'
END = '</body>'
assert page.count('/*FONTS*/') == 1 and page.count('/*SONGS*/') == 1 and page.count(HEAD) == 1 and page.count(END) == 1
page = page.replace('/*FONTS*/', fonts).replace('/*SONGS*/', songs)
# The single file carries the instrument sounds inside. The hosted version loads them from sounds-1.json and drums-1.json.
sounds = json.loads((here / 'sounds-1.json').read_text(encoding='utf-8'))
sounds = json.dumps({k: v for k, v in sounds.items() if k not in ('over', 'dist')}, separators=(',', ':'))  # replaced by the amp in the app
drums = (here / 'drums-1.json').read_text(encoding='utf-8')
single = page.replace('<script>\n{', '<script type="application/json" id="soundData">' + sounds + '</script>\n<script type="application/json" id="drumData">' + drums + '</script>\n<script>\n{', 1)
assert 'id="soundData"' in single
(here / 'standalone/Band Metronome.html').write_text(single, encoding='utf-8')

hosted = page.replace(HEAD, HEAD + '''
<meta name="mobile-web-app-capable" content="yes">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">''')
hosted = hosted.replace(END, '''<script>if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});</script>
</body>''')
(here / 'index.html').write_text(hosted, encoding='utf-8')
print('Built index.html and standalone/Band Metronome.html')
