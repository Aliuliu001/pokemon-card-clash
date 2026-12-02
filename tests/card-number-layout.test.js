const assert = require('assert');
const fs = require('fs');

const game = fs.readFileSync('js/game.js', 'utf8');

assert.match(game, /Dải đầu thẻ đã được chừa/, 'Card content must reserve a dedicated number strip');
assert.match(game, /top-1 sm:top-1\.5 md:top-2/, 'Number badge must sit inside the card');
assert.doesNotMatch(game, /badge\.className = `[^`]*-translate-y-1\/2/, 'Number badge must not hang across card rows');
assert.match(game, /pt-4 sm:pt-5 md:pt-6/, 'All image/text card layouts must leave space under the badge');

console.log('PASS: number badges remain inside their own reserved card strip');
