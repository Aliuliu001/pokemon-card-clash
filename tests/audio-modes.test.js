const assert = require('assert');
const fs = require('fs');

const game = fs.readFileSync('js/game.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

assert.match(game, /const BGM_SRC = 'assets\/audio\/littleroot-town\.mp3';/, 'The approved MP3 must be loaded from a GitHub Pages-relative asset path');
assert.match(game, /function setAudioMode\(mode, userInitiated\)/, 'One mode setter must coordinate every audio control');
assert.match(game, /const AUDIO_MODES = \{[\s\S]*?SFX_ONLY:[\s\S]*?GAME_AND_MUSIC:[\s\S]*?MUTE_ALL:/, 'The three approved audio modes must exist');
assert.match(game, /bgmAudio\.loop = true/, 'The approved MP3 must loop');
assert.match(game, /bgmAudio\.volume = 0\.18/, 'Background music must be lower than sound effects');
assert.match(game, /bgmAudio\.pause\(\)/, 'Mute/SFX-only must stop the background track immediately');
assert.match(game, /audioMode: audioMode/, 'The selected sound mode must be saved');
assert.match(game, /if \(s\.audioMode\)/, 'The selected sound mode must be restored');
assert.match(html, /id="sound-menu"/, 'The speaker must open a visible mode menu');
assert.doesNotMatch(html, /id="btn-music"/, 'The separate music button must be removed to avoid conflicting controls');

console.log('PASS: one saved speaker menu controls SFX-only, game+music, and mute');
