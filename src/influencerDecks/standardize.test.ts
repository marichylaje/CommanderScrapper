import assert from 'node:assert/strict';
import { test } from 'node:test';

import { standardizeDeck } from './standardize.js';
import { isValidBracketRating, type InfluencerDeck } from './types.js';

const baseDeck = (extra: Partial<InfluencerDeck> = {}): InfluencerDeck => ({
  name: 'Deck',
  commander: 'Sol Ring Fan',
  influencerName: 'Someone',
  socialNetworks: [{ instagram: null, tiktok: null, youtube: null }],
  deckDescription: { en: '', es: '', it: '', de: '', ja: '', pt: '', fr: '' },
  cards: [],
  source: {
    platform: 'moxfield',
    deckId: 'abc',
    url: 'https://moxfield.com/decks/abc',
    commanders: [],
    sheetTab: 'Moxfield',
    sheetRow: 3,
  },
  ...extra,
});

test('isValidBracketRating only accepts 1-5 in steps of 0.5', () => {
  for (const ok of [1, 1.5, 2.5, 5]) assert.equal(isValidBracketRating(ok), true);
  for (const bad of [0, 0.5, 5.5, 2.3, '3', null, undefined, NaN]) assert.equal(isValidBracketRating(bad), false);
});

test('standardizeDeck keeps a valid bracketRating and omits missing or invalid ones', () => {
  assert.equal(standardizeDeck(baseDeck({ bracketRating: 3.5 })).bracketRating, 3.5);
  assert.equal('bracketRating' in standardizeDeck(baseDeck()), false);
  assert.equal('bracketRating' in standardizeDeck(baseDeck({ bracketRating: null })), false);
  assert.equal('bracketRating' in standardizeDeck(baseDeck({ bracketRating: 7 })), false);
});
