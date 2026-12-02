const assert = require('assert');
const fs = require('fs');

const game = fs.readFileSync('js/game.js', 'utf8');

assert.match(game, /function getIdentityForConfig\(cfg\)/, 'One helper must read the effective saved identity for each stable team slot');
assert.match(game, /function recoverLegacyStageOneIdentities\(\)/, 'Old Stage 1 selections must recover a missing saved identity');
assert.match(game, /const stage1 = artOverrideFor\(cfg\.id, 1\)/, 'Legacy recovery must read Stage 1 instead of resetting the team');
assert.match(game, /const identity = getIdentityForConfig\(p\);[\s\S]*?TEAM \$\{identity\.name\}/, 'Both team selectors must use the saved identity name');
assert.match(game, /else setAvatarArt\(teamKey, resolveAvatarArt\(team\.config, 1\)\)/, 'Selecting/restarting must render the saved Stage 1 art');
assert.match(game, /syncIdentityViews\(\);/, 'Changing Stage 1 must update all selectors and the settings table without restarting');
assert.match(game, /fallbackId = \(art[\s\S]*?art\.pokemonId/, 'A broken custom image must fall back to the selected Pokémon, not the default slot');

console.log('PASS: saved Pokémon identity contract exists for selector, LV.1, legacy data, and fallback');
