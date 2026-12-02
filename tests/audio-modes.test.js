const assert = require('assert');
const fs = require('fs');

const game = fs.readFileSync('js/game.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

assert.match(game, /const BGM_SRC = 'assets\/audio\/littleroot-town\.mp3';/, 'The approved MP3 must use a GitHub Pages-relative asset path');
assert.match(game, /function setBackgroundMusic\(enabled, userInitiated\)/, 'One BGM setter must coordinate toolbar and Settings');
assert.match(game, /function setSoundEffects\(enabled, userInitiated\)/, 'SFX must retain its independent setter');
assert.match(game, /soundButton\.addEventListener\('click', \(\) => setBackgroundMusic\(!bgmEnabled, true\)\)/, 'Toolbar must directly toggle background music');
assert.match(game, /bgmAudio\.loop = true/, 'The MP3 must loop');
assert.match(game, /bgmAudio\.volume = 0\.18/, 'Background music must be lower than sound effects');
assert.match(game, /bgmAudio\.pause\(\)/, 'Turning music off must stop the background track');
assert.match(game, /sfxEnabled: soundEnabled/, 'SFX choice must be saved');
assert.match(game, /bgmEnabled: bgmEnabled/, 'BGM choice must be saved');
assert.match(game, /let soundEnabled = true/, 'New sessions must default SFX to enabled');
assert.doesNotMatch(html, /id="sound-menu"/, 'Toolbar must not retain the old audio menu');
assert.match(html, /id="btn-sound"[^>]*aria-pressed="false"/, 'Toolbar music button must expose its off state');
assert.doesNotMatch(html, /id="btn-music"/, 'There must be no competing music control');

console.log('PASS: direct music toggle keeps independent SFX and BGM settings');
