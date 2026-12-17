'use strict';
// Section 19. Exhaust the collinear four-sets skipped by replay.js and
// check the interface to the saved CAS records. This does not run the CAS.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const cwd = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(cwd, name), 'utf8');
const grid = ['BGF', 'JEA', 'DCH'];
const labels = [...grid.join('')].sort();
function area(a, b, c) {
  const pos = x => grid.join('').indexOf(x);
  const x = t => pos(t) % 3, y = t => Math.floor(pos(t) / 3);
  return (x(b)-x(a))*(y(c)-y(a)) - (x(c)-x(a))*(y(b)-y(a));
}
function* choose(items, size) {
  if (!size) { yield []; return; }
  for (let i=0; i<=items.length-size; ++i)
    for (const rest of choose(items.slice(i+1), size-1))
      yield [items[i], ...rest];
}
// Each determinant is an integer of magnitude at most four.
const squares = new Set([1, 4, 9, 16]);
let sets = 0, onLine = 0, badRatio = 0;
for (const holes of ['AB','AC','AE','AF','AJ','BD','BE','BH']) {
  const mask = labels.filter(x => !holes.includes(x));
  for (const empty of choose(mask, 4)) {
    if (![...choose(empty, 3)].some(t => area(...t) === 0)) continue;
    sets++;
    for (const [a,b] of choose(mask.filter(x => !empty.includes(x)), 2)) {
      const values = empty.map(c => area(a,b,c));
      // Match the first label with each other label exactly once.
      for (let i=1; i<=3; i++) {
        if (values.includes(0)) { onLine++; continue; }
        const [u,v] = values.filter((_, j) => j !== 0 && j !== i);
        assert(!(squares.has(values[0]*values[i]) && squares.has(u*v)),
               JSON.stringify({holes, empty, a, b, i}));
        badRatio++;
      }
    }
  }
}
assert.deepEqual([sets,onLine,badRatio], [108,444,528]);
console.log('Collinear branch:', sets, 'sets;', onLine, 'on line;', badRatio, 'failed ratios.');

for (const [file, ...args] of [['replay.sing'], ['check.gp','check'], ['four.gp','four']]) {
  const source = execFileSync(process.execPath, ['../scripts/replay.js', ...args],
                              {cwd, encoding:'utf8'});
  assert(source === read(file), file + ' differs from generated input');
}
// The final index in a system name counts available radical choices.
// Identify the t-multiple directly, as it can be the sole choice.
const systems = new Map();
for (const [,name,formula] of read('replay.sing').matchAll(/^run\("([^"]+)",(.*)$/gm)) {
  const multiple = formula.includes('*(a*t-b*');
  assert(multiple !== formula.includes('*(a+b*t)'));
  assert(!systems.has(name));
  systems.set(name, multiple);
}
assert.equal(systems.size, 540);
assert.equal(read('four.gp').match(/^go\("/gm).length, 318);
const lines = read('rats').trim().split('\n').filter(l => !l.startsWith('//'));
assert.equal(lines.length, 6*236);
const records = new Set();
const negate = q => q === '0' ? q : q.startsWith('-') ? q.slice(1) : '-'+q;
for (let i=0; i<lines.length; i+=6) {
  const [name,a,b,c,d,k] = lines.slice(i,i+6);
  assert(systems.has(name));
  assert.equal(a,'1');
  assert.notEqual(b,'0');
  // t -> -t changes b. The second choice for g also needs a global
  // sign change of g, so its free R coefficient changes sign as well.
  const positive = b.startsWith('-') ? [name,a,negate(b),c,systems.get(name) ? negate(d) : d,k]
                                     : [name,a,b,c,d,k];
  const key = JSON.stringify(positive);
  const signed = (b.startsWith('-') ? '-' : '+') + key;
  assert(!records.has(signed), signed);
  records.add(signed);
}
for (const row of records) assert(records.has((row[0] === "+" ? "-" : "+") + row.slice(1)), row);
assert.equal(read('check.gp').match(/^R=/gm).length,118);
console.log('Generated inputs match. 540 systems, 118 sign pairs, 318 four-label calls.');
