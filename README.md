# Sabari Beats

A responsive Ayyappa devotional library with Telugu, English phonetic and Tamil lyrics.

## Run locally

Requires Node.js 18 or later. No dependencies or build step are needed.

```sh
node server.js
```

Open http://localhost:3000. Set `PORT` to change the port. Run tests with `node --test`.

## Publish

Deploy `index.html`, `style.css`, `app.js`, `songs.js`, `temple.svg`, `mark.svg` and the entire `assets/` directory to the site root on a static host. Alternatively, run `node server.js` on a Node host. Configure the host to serve JavaScript modules, PNG, SVG, ICO and MP3 with their correct MIME types. Enable HTTP byte-range requests for audio seeking. The included server supports these requests.

The application uses hash routes, so no route rewrites are required. Google Fonts are optional and fall back to system fonts. Favorites are stored locally in each browser.

## Content

`songs.js` contains the editable catalog. The lyric entries were transcribed from the supplied PDFs. English entries are phonetic transliterations. Harivarasanam and Padi Song are audio-only entries, with MP3 tracks extracted from the supplied videos. The waveform display is based on the audio samples.

Some PDF scripts use embedded fonts with incomplete text mappings. Review the Telugu and Tamil spellings against the source PDFs before public release. Confirm permission to publish the supplied lyrics, recordings and artwork.

## Artwork

The supplied Sabari Beats artwork is in `assets/logo.png` and is used for the logo and favicon. The local `temple.svg` illustration depicts a Kerala-style sloping roof, timber shrine and steps. Regenerate it with `node generate-art.js`.
