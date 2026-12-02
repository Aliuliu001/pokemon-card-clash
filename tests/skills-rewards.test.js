const assert = require('assert');
const fs = require('fs');

const config = fs.readFileSync('js/config.js', 'utf8');
const game = fs.readFileSync('js/game.js', 'utf8');
const html = fs.readFileSync('index.html', 'utf8');

assert.match(config, /id: 'TEAM_CHALLENGE'/, 'Team Challenge must be a selectable special card');
assert.match(config, /id: 'BONUS'/, 'Bonus must be a selectable special card');
assert.match(config, /id: 'HP_SWAP'/, 'HP Swap must replace the former generic swap card');
assert.match(config, /id: 'STEAL_25'/, '25% steal must remain available');
assert.match(config, /id: 'STEAL_50'/, '50% steal must remain available');
assert.doesNotMatch(config, /id: 'HALVE'|id: 'LOSE_|id: 'STEAL_10'|id: 'STEAL_75'/, 'Removed skills must not be dealt into new games');

assert.match(game, /function getRewardRange\(\)/, 'Challenge and Bonus need one shared reward-range helper');
assert.match(game, /Math\.ceil\(1\.5 \* (?:Number\()?SCORE_SETTINGS\.posMin\)?\)/, 'The shared reward minimum must be 1.5 × positive minimum, rounded up');
assert.match(game, /Math\.floor\(1\.5 \* (?:Number\()?SCORE_SETTINGS\.posMax\)?\)/, 'The shared reward maximum must be 1.5 × positive maximum, rounded down');
assert.match(game, /function beginTeamChallenge\(teamId\)/, 'Team Challenge must let the organiser choose a winner');
assert.match(game, /function beginBonus\(teamId\)/, 'Bonus must offer six Pokémon choices');
assert.match(game, /BONUS_POKEMON_TYPES/, 'Bonus must contain six typed Pokémon choices');
assert.match(game, /challengeRewardLocked|bonusRewardLocked/, 'Rewards must be locked before their animation runs');
assert.match(game, /Math\.max\(0, otherTeam\.score\)/, 'Steal must never take points from a zero or negative opponent');
assert.match(game, /const timeLimit = bombFuseTime \|\| \(isTimedSkill \? 0 : \(parseFloat\(item\.time\) \|\| 0\)\);/, 'Deferred Challenge/Bonus cards must not inherit the lesson timer');

assert.match(html, /id="skill-action-modal"/, 'Skill actions need their own modal');
console.log('PASS: approved skills, reward contract, and no-timer Steal path exist');
