import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitLatin } from '../src/i18n/bidi.ts';

const latin = (s) => splitLatin(s).filter((r) => r.latin).map((r) => r.text);

test('Latin names inside Arabic become single runs, without the sentence punctuation', () => {
  assert.deepEqual(latin('وكيل PQN للعبة Super Mario Bros.'), ['PQN', 'Super Mario Bros']);
  assert.deepEqual(latin('دقة كشف 0.953 عند IoU 0.5، ودقة'), ['IoU 0.5']);
  assert.deepEqual(latin('تبدو الصيغة SHA-256(secret ‖ message) رمزًا'), ['SHA-256(secret ‖ message)']);
  assert.deepEqual(latin('(Gallici وزملاؤه، 2025)'), ['Gallici']);
  assert.deepEqual(latin('(0x00 مقابل 0x01)'), ['0x00', '0x01']);
  assert.deepEqual(latin('على GitHub (بالإنجليزية) ←'), ['GitHub']);
});

test('the pieces join back to the original text', () => {
  const s = 'مبني بـ React وExpress وPostgreSQL.';
  assert.equal(splitLatin(s).map((r) => r.text).join(''), s);
});
