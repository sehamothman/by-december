import assert from 'node:assert/strict';
import test from 'node:test';
import { matchPicture, parseGoals } from '../static/js/goals.js';

test('splits text into clean goals', () => {
  assert.deepEqual(parseGoals('I want to learn guitar, buy a house and get fit'),
    ['Learn guitar', 'Buy a house', 'Get fit']);
});
test('keeps numbers with commas together', () => {
  assert.deepEqual(parseGoals('save 10,000 dollars'), ['Save 10,000 dollars']);
});
test('stops at 27 goals', () => {
  assert.equal(parseGoals(Array.from({ length: 40 }, (_, i) => `goal ${i}`).join(',')).length, 27);
});
test('matches goals to pictures', () => {
  assert.equal(matchPicture('Learn to swim'), 'swim');
  assert.equal(matchPicture('Buy a car'), 'car');
  assert.notEqual(matchPicture('A new career'), 'car');
  assert.equal(matchPicture('Zog'), null);
});
