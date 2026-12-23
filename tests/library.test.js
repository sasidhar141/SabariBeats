import test from 'node:test';
import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import { songs } from '../songs.js';

test('catalog has unique IDs and complete metadata', () => {
  assert.equal(new Set(songs.map(s=>s.id)).size,songs.length);
  for (const song of songs) {
    assert.match(song.id,/^[a-z0-9-]+$/);
    for (const key of ['title','native','tamil','category']) assert.ok(song[key],song.id+': '+key);
  }
});

test('lyric entries contain all three scripts', () => {
  const lyrics=songs.filter(s=>!s.audio);
  assert.equal(lyrics.length,7);
  for (const song of lyrics) {
    for (const [lang,pattern] of [['te',/[\u0c00-\u0c7f]/],['ta',/[\u0b80-\u0bff]/],['en',/[A-Za-z]/]]) {
      assert.match(song.verses[lang],pattern,song.id+': '+lang);
      assert.doesNotMatch(song.verses[lang],/\uFFFD|Original sample verse/,song.id+': '+lang);
    }
  }
});

test('audio entries have playable assets and waveform data', async () => {
  const audio=songs.filter(s=>s.audio);
  assert.deepEqual(audio.map(s=>s.id),['harivarasanam','padi-song']);
  for (const song of audio) {
    assert.equal(song.verses,undefined);
    assert.equal(song.peaks.length,64);
    assert.ok((await stat(new URL('../'+song.audio,import.meta.url))).size>100000);
  }
});
