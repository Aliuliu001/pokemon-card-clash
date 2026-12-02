const assert = require('assert');
const fs = require('fs');

const game = fs.readFileSync('js/game.js', 'utf8');

assert.match(game, /function resolveGalaxyArt\(team\)/, 'Galaxy artwork needs its own resolver from the active team stage');
assert.match(game, /const art = resolveAvatarArt\(team\.config, stage\)/, 'Galaxy resolver must read the same effective stage artwork as the arena avatar');
assert.match(game, /const galaxyArt = resolveGalaxyArt\(team\);[\s\S]*?src="\$\{galaxyArt\.src\}"/, 'Both galaxy images must use the effective custom/evolved artwork, never the default team-slot id');
assert.doesNotMatch(game, /const pokeId = team\.config\.id;[\s\S]{0,1000}CARD GALAXY/, 'Galaxy display must not construct art from the default team-slot id');

console.log('PASS: empty-back galaxy artwork follows the active team identity and evolution stage');
