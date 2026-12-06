const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const source = fs.readFileSync('js/game.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');
assert.match(source, /function normalizeScoreMode\(value\)\s*\{\s*return value === 'random' \? 'random' : 'balanced';/, 'Only Random is valid; missing or invalid values must become Balanced');
assert.match(source, /scoreMode: SCORE_MODE/, 'Score mode must be saved in normal and backup settings');
assert.match(source, /SCORE_MODE = normalizeScoreMode\(s\.scoreMode\)/, 'Loading older or invalid settings must return to Balanced');
assert.match(source, /setScoreMode\(input\.value\)/, 'Mode radio changes must apply immediately');
assert.doesNotMatch(source.slice(source.indexOf("input[name=\"score-mode\"]"), source.indexOf("input[name=\"score-mode\"]") + 300), /initGame\(|loadData\(/, 'Changing Score Mode must not restart the game');
assert.match(html, /name="score-mode" value="balanced"/, 'Balanced option must be present');
assert.match(html, /name="score-mode" value="random"/, 'Random option must be present');
assert.match(html, /Applies to the next normal card\. No restart needed\./, 'UI must tell teachers the setting applies without restart');
const start = source.indexOf('        function getBalanceThreshold(');
const end = source.indexOf('\n        // Tạo danh sách thẻ trước', start);
assert.ok(start >= 0 && end > start, 'Score-mode helpers must be defined immediately before generateDynamicValue');
const normalizeScoreMode = (value) => value === 'random' ? 'random' : 'balanced';

const sandbox = {
    normalizeScoreMode,
    SCORE_SETTINGS: { posMin: 10, posMax: 100, negMin: 10, negMax: 40 },
    SCORE_MODE: 'balanced',
    teams: {
        team1: { score: 0, flipped: 1 },
        team2: { score: 0, flipped: 1 }
    },
    Math: Object.create(Math)
};
vm.createContext(sandbox);
vm.runInContext(source.slice(start, end), sandbox);

const roll = (value) => { sandbox.Math.random = () => value; };
const valueFor = (teamId, score, otherScore, flipped, random) => {
    sandbox.teams[teamId].score = score;
    sandbox.teams[teamId === 'team1' ? 'team2' : 'team1'].score = otherScore;
    sandbox.teams[teamId].flipped = flipped;
    roll(random);
    return sandbox.generateDynamicValue(teamId);
};

assert.strictEqual(normalizeScoreMode(), 'balanced', 'Missing score mode defaults to Balanced');
assert.strictEqual(normalizeScoreMode('bad-value'), 'balanced', 'Unknown score mode defaults to Balanced');
assert.strictEqual(normalizeScoreMode('random'), 'random', 'Random remains valid');

assert.strictEqual(sandbox.getBalanceThreshold({ posMin: 10, posMax: 100 }), 82.5, '10–100 uses threshold 82.5 without rounding');
assert.strictEqual(sandbox.getBalanceThreshold({ posMin: 50, posMax: 200 }), 187.5, 'Threshold follows changed scale');
assert.strictEqual(sandbox.getBalanceThreshold({ posMin: 100, posMax: 500 }), 450, 'Threshold follows larger scale');
assert.strictEqual(sandbox.getBalanceThreshold({ posMin: 10, posMax: 100 }), sandbox.getBalanceThreshold({ posMin: 20, posMax: 200 }) / 2, 'Scaling all positive values preserves the threshold ratio');

sandbox.SCORE_MODE = 'balanced';
assert.strictEqual(sandbox.getBombChance(82, 82.5, 'balanced'), 0.30, 'Below threshold stays at 30%');
assert.strictEqual(sandbox.getBombChance(82.5, 82.5, 'balanced'), 2 / 3, 'Leader at threshold uses exactly 2/3');
assert.strictEqual(sandbox.getBombChance(-82.5, 82.5, 'balanced'), 0.15, 'Trailing team at threshold uses 15%');
assert.strictEqual(sandbox.getBombChance(-83, 82.5, 'balanced'), 0.15, 'Beyond threshold remains 15%');
assert.ok(valueFor('team1', 83, 0, 1, 0.6666) < 0, 'RNG below 2/3 gives leader a Bomb');
assert.ok(valueFor('team1', 83, 0, 1, 2 / 3) > 0, 'RNG at 2/3 does not give leader a Bomb');
assert.strictEqual(valueFor('team1', 83, 0, 0, 0), 10, 'First normal draw is always positive');

const equalRangeValue = valueFor('team1', 82, 0, 1, 0.99);
assert.strictEqual(equalRangeValue, 100, 'Below threshold draws across the full positive range');
assert.strictEqual(valueFor('team1', 83, 0, 1, 0.99), 50, 'At threshold the leader is limited to the balancing low-value half');

sandbox.SCORE_MODE = 'random';
const randomA = valueFor('team1', 400, 100, 1, 0.99);
const randomB = valueFor('team1', -300, 900, 1, 0.99);
assert.strictEqual(randomA, 100, 'Random mode can draw the full positive maximum');
assert.strictEqual(randomA, randomB, 'Random mode ignores score difference');
assert.ok(valueFor('team1', 400, 100, 1, 0.29999) < 0, 'Random Bomb chance is 30% below the boundary');
assert.ok(valueFor('team1', 400, 100, 1, 0.30) > 0, 'Random Bomb chance ends exactly at 30%');
assert.strictEqual(valueFor('team1', 400, 100, 0, 0), 10, 'Random first draw remains positive');

console.log('PASS: score mode thresholds, Bomb odds, full-range Random, and first-draw safety');
