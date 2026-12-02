const assert = require('assert');
const fs = require('fs');

const config = fs.readFileSync('js/config.js', 'utf8');
const game = fs.readFileSync('js/game.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('css/style.css', 'utf8');

// Toolbar music is a direct toggle. SFX remains independent in Settings.
assert.doesNotMatch(html, /id="sound-menu"/, 'Toolbar must not retain the audio-mode menu');
assert.doesNotMatch(game, /AUDIO_MODES|setAudioMode\(/, 'Audio must not collapse independent SFX/BGM settings into menu modes');
assert.match(game, /function setBackgroundMusic\(enabled, userInitiated\)/, 'One BGM setter must keep toolbar and Settings synchronized');
assert.match(game, /soundButton\.addEventListener\('click', \(\) => setBackgroundMusic\(!bgmEnabled, true\)\)/, 'Toolbar click must toggle only background music');
assert.match(game, /button\.classList\.toggle\('toggled-on', bgmEnabled\)/, 'Toolbar lit state must reflect background music only');
assert.match(game, /let soundEnabled = true/, 'New sessions must default game sound effects to on');
assert.match(game, /if \(id === 'setting-sfx'\) setSoundEffects\(el\.checked, true\)/, 'Settings SFX switch must remain independent');
assert.match(game, /if \(id === 'setting-bgm'\) setBackgroundMusic\(el\.checked, true\)/, 'Settings BGM switch must use the shared BGM setter');

// Both Steal strengths are attack cards but must never acquire card-timer/bomb state.
assert.match(game, /function isDeferredSkillCard\(cardData\)/, 'Deferred skills must be explicitly identified');
assert.match(game, /const isTimedSkill = isDeferredSkillCard\(cardData\);/, 'Timed-card rendering must identify deferred skills');
assert.match(game, /const timeLimit = bombFuseTime \|\| \(isTimedSkill \? 0 : \(parseFloat\(item\.time\) \|\| 0\)\);/, 'Deferred skills must never inherit the lesson-card timer');
assert.match(game, /case actionId\.startsWith\('STEAL_'\):[\s\S]*?Math\.max\(0, otherTeam\.score\)/, 'Steal 25% and 50% must only take non-negative opponent points');

// Challenge winner has the only animated avatar while the three-second reward rolls.
assert.match(game, /button\.classList\.add\('is-winner', 'is-shaking'\)/, 'Chosen Challenge winner must highlight and shake');
assert.match(game, /button\.classList\.remove\('is-shaking'\)/, 'Challenge winner shake must stop when reward is final');
assert.match(css, /\.skill-team-choice\.is-winner/, 'Winner highlight needs visible styling');
assert.match(css, /\.skill-team-choice\.is-shaking img/, 'Winner avatar needs shake animation styling');

// Bonus is always six fixed type/color slots with a distinct random Pokémon in each.
assert.match(config, /const BONUS_POKEMON_TYPES = \[/, 'Bonus Pokémon type pool belongs in config');
for (const type of ['fire', 'water', 'grass', 'electric', 'psychic', 'ghost']) {
  assert.match(config, new RegExp("type: '" + type + "'"), `Bonus pool must include ${type}`);
}
assert.match(game, /function getBonusPokemonChoices\(\)/, 'Bonus must generate its six choices once per popup');
assert.match(game, /new Set\(choices\.map\(choice => choice\.id\)\)\.size === 6/, 'Bonus choices must not repeat a Pokémon');
assert.match(game, /data-bonus-pokemon/, 'Bonus buttons must represent Pokémon, not Poké Balls');
assert.match(game, /Choose one Pokémon/, 'Bonus text must describe Pokémon selection');
assert.match(css, /\.bonus-pokemon-grid/, 'Bonus Pokémon grid needs galaxy layout CSS');

console.log('PASS: approved music, Steal, Challenge and Bonus contracts exist');
