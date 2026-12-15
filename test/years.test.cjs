const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Exercise the inline converter rather than maintaining a second copy of it.
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .find(match => match[1].includes('function parseNum('))[1];
const fields = new Map();
function getElementById(id) {
  if (!fields.has(id)) fields.set(id, {
    value: '', addEventListener(event, fn) { this[event] = fn; }
  });
  return fields.get(id);
}
vm.runInNewContext(script, {document: {getElementById}});
function convert(era, value, stem = '') {
  getElementById('era').value = String(era);
  getElementById('gz').value = stem;
  const num = getElementById('num');
  num.value = value;
  num.input();
  return getElementById('big').textContent;
}
test('Republic years with positional digits, shorthand units and suffixes', () => {
  for (const [value,year] of [
    ['一一二','2023'], ['一〇三年','2014'], ['一百零三年','2014'], ['一百一十二','2023'],
    ['元年','1912'], ['二百','2111'], ['１０１','2012'], ['  十五年  ','1926']
  ]) assert.equal(convert(11, value), year, value);
});
test('Guangxu year 23 is independent of notation', () => {
  for (const value of ['廿三','二十三','二三','23','２３']) assert.equal(convert(9,value), '1897');
});
test('out-of-range years and malformed input cannot leave a plausible year on screen', () => {
  for (const value of ['二十十','三十五','百百','0','12x','1.1','999999999999999999']) {
    assert.equal(convert(9,'元'), '1875');
    assert.equal(convert(9,value), '?', value);
    assert.equal(getElementById('cands').textContent, '');
  }
});
test('every supported Republic year accepts positional characters', () => {
  for (let n=1; n<=200; n++) {
    const digits = String(n).replace(/\d/g, d => '〇一二三四五六七八九'[Number(d)]);
    assert.equal(convert(11,digits), String(n+1911), digits);
  }
});
test('stem only still produces alternative years, and clearing the form clears the result', () => {
  assert.match(convert(0,'','0'), /1984/);
  assert.equal(convert(0,''), '—');
});
