const assert = require('assert');
const fs = require('fs');

const game = fs.readFileSync('js/game.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('css/style.css', 'utf8');

// Legacy saved games must get the safe default: fuse on for 7 seconds.
assert.match(game, /let bombFuseEnabled = true;/, 'Bomb fuse must default to enabled');
assert.match(game, /let bombFuseSeconds = 7;/, 'Bomb fuse must default to 7 seconds');
assert.match(game, /bombFuseEnabled: bombFuseEnabled,\s*bombFuseSeconds: bombFuseSeconds/, 'Fuse settings must persist with normal settings');
assert.match(game, /function normalizeBombFuseSeconds\(value\)/, 'Fuse duration must validate invalid values');
assert.match(game, /Math\.min\(60, Math\.max\(1, parsed\)\)/, 'Fuse duration must remain between 1 and 60 seconds');
assert.match(html, /id="setting-bomb-fuse"/, 'Settings must include a bomb fuse switch');
assert.match(html, /id="setting-bomb-fuse-seconds"/, 'Settings must include a fuse-seconds field');

// A normal negative card gets exactly one dedicated timer path, but ordinary cards keep their lesson time.
assert.match(game, /const bombFuseTime = isBomb && bombFuseEnabled \? normalizeBombFuseSeconds\(bombFuseSeconds\) : 0;/, 'Enabled bomb fuse must override only bomb card timing');
assert.match(game, /const timeLimit = bombFuseTime \|\| \(isTimedSkill \? 0 : \(parseFloat\(item\.time\) \|\| 0\)\);/, 'Non-bomb timing must remain intact');
assert.match(game, /function resolveBombFuse\(\)/, 'Bomb fuse needs one resolution gate');
assert.match(game, /if \(!currentActiveCard \|\| isProcessingModal\) return;/, 'Resolution gate must stop collisions/double scoring');
assert.doesNotMatch(html, /id="bomb-edge-fuse"/, 'Bomb must not show a burning wire around the card frame');
assert.doesNotMatch(css, /\.bomb-edge-fuse/, 'Bomb border-fuse styling must be removed');
assert.match(html, /id="fuse-container" class="hidden absolute -top-8 left-6 right-0/, 'Countdown bar must sit above the card top edge and reach the bomb side');
assert.match(html, /id="fuse-bar"/, 'Bomb must retain one horizontal shrinking time bar');
assert.match(html, /id="fuse-text"/, 'Bomb time bar must retain its countdown number');
assert.doesNotMatch(html, /Q 12 10 20 4/, 'Static bomb placeholder must not keep the curved wick');
assert.doesNotMatch(game, /Q 12 10 20 4/, 'Live bomb must not keep the curved wick above it');
assert.doesNotMatch(html, /spark-fx/, 'Static bomb placeholder must not keep the flashing wick spark');
assert.doesNotMatch(game, /<div class=["']spark-fx/, 'Live bomb markup must not create the flashing wick spark');

// Snow control keeps manual defuse and has the requested ice styling/artwork.
assert.match(game, /assets\/bomb-snow\.jpg/, 'Bomb defuse control must use supplied snow artwork');
assert.match(game, /btnSkip\.setAttribute\('aria-label', 'Freeze bomb'\)/, 'Snow control must have an accessible action label');
assert.match(css, /\.bomb-freeze-button/, 'Snow control must have its own icy button style');
assert.match(css, /\.bomb-freeze-button img \{ display: block; width: 100%; height: 100%; object-fit: cover; object-position: center; border-radius: 50%;/, 'Snow artwork must fully fill the circular frame');
assert.match(game, /function skipHandler\(isManualDefuse = true\)/, 'Existing manual defuse path must stay in place');

// A shield blocks exactly one ordinary bomb loss and undo snapshots include shield state.
assert.match(game, /const scoreSnapshot = \(\) => \(\{ t1: teams\.team1\.score, t2: teams\.team2\.score, shield1: teams\.team1\.hasShield, shield2: teams\.team2\.hasShield \}\);/, 'Undo snapshot must include both shield states');
assert.match(game, /if \(isBomb && teams\[teamId\]\.hasShield\)/, 'Normal bomb must check shield before deducting');
assert.match(game, /teams\[teamId\]\.hasShield = false;[\s\S]*?floatText = 'BLOCKED! 🛡️';/, 'Bomb must consume exactly one shield and report blocked');
assert.match(game, /teams\.team1\.hasShield = !!h\.before\.shield1;/, 'Undo must restore team 1 shield');
assert.match(game, /teams\.team2\.hasShield = !!h\.before\.shield2;/, 'Undo must restore team 2 shield');

// Crab artwork is scoped only to Team Challenge, never Bonus or a later modal.
assert.match(game, /actionModal\.classList\.add\('team-challenge-active'\)/, 'Team Challenge must enable crab backdrop');
assert.match(game, /actionModal\.classList\.remove\('team-challenge-active'\)/, 'Close/reset must remove crab backdrop');
assert.match(css, /#skill-action-modal\.team-challenge-active::before/, 'Crab background must be an independent blurred layer');
assert.match(css, /team-challenge-crab\.jpg/, 'Crab artwork must be loaded from local assets');

console.log('PASS: ice bomb, fuse, shield and Team Challenge contracts exist');
