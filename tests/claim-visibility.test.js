import test from 'node:test';
import assert from 'node:assert/strict';

import { canViewDependentClaim } from '../src/claim-visibility.js';
import { listDependentClaims, findDependentClaim } from '../src/claim-status.js';

const routineClaim = {
  id: 'SYN-ROUTINE',
  status: 'Processed',
  billed: 100,
  planPaid: 80,
  sensitive: false
};

const sensitiveClaim = {
  id: 'SYN-SENSITIVE',
  status: 'Denied',
  billed: 900,
  planPaid: 0,
  sensitive: true
};

test('001-US3-AS1: shows routine and hides sensitive claims for a 16-year-old', () => {
  assert.equal(canViewDependentClaim({ age: 16, confidential: false, sensitive: false }), true);
  assert.equal(canViewDependentClaim({ age: 16, confidential: false, sensitive: true }), false);
  assert.equal(canViewDependentClaim({ age: 9, confidential: false, sensitive: true }), true);
  assert.equal(canViewDependentClaim({ age: 13, confidential: false, sensitive: false }), true);
  assert.equal(canViewDependentClaim({ age: 17, confidential: false, sensitive: true }), false);
  assert.equal(canViewDependentClaim({ age: 18, confidential: false, sensitive: false }), false);
});

test('001-US3-AS2: hides a claim when confidential status is unknown', () => {
  assert.equal(canViewDependentClaim({ age: 9, confidential: undefined, sensitive: false }), false);
  assert.equal(canViewDependentClaim({ age: undefined, confidential: false, sensitive: false }), false);
  assert.equal(canViewDependentClaim({ age: -1, confidential: false, sensitive: false }), false);
  assert.equal(canViewDependentClaim({ age: 9.5, confidential: false, sensitive: false }), false);
  assert.equal(canViewDependentClaim({ age: 9, confidential: false, sensitive: undefined }), false);
});

test('001-US3-AS3: hides all claims for a confidential 9-year-old', () => {
  const withClaims = {
    authenticated: true,
    subscriber: true,
    dependent: { age: 9, confidential: true },
    claims: [routineClaim, sensitiveClaim]
  };
  const withNoClaims = {
    authenticated: true,
    subscriber: true,
    dependent: { age: 9, confidential: false },
    claims: []
  };

  assert.deepEqual(listDependentClaims(withClaims), listDependentClaims(withNoClaims));
});

test('001-US3-AS4: removing a sensitive adolescent claim changes no list response field', () => {
  const withTwoClaims = {
    authenticated: true,
    subscriber: true,
    dependent: { age: 16, confidential: false },
    claims: [routineClaim, sensitiveClaim]
  };
  const withRoutineClaim = {
    ...withTwoClaims,
    claims: [routineClaim]
  };

  assert.deepEqual(listDependentClaims(withTwoClaims), listDependentClaims(withRoutineClaim));
});

test('001-US3-AS5: adult lists with and without claims are identical', () => {
  const withTwoClaims = {
    authenticated: true,
    subscriber: true,
    dependent: { age: 19, confidential: false },
    claims: [routineClaim, sensitiveClaim]
  };
  const withNoClaims = {
    ...withTwoClaims,
    claims: []
  };

  const response = listDependentClaims(withTwoClaims);
  assert.deepEqual(response, listDependentClaims(withNoClaims));
  assert.match(response.message, /private/i);
});

test('001-US3-AS6: hidden and missing lookups return identical 404 responses', () => {
  const input = {
    authenticated: true,
    subscriber: true,
    dependent: { age: 16, confidential: false },
    claims: [routineClaim, sensitiveClaim]
  };

  const hiddenResponse = findDependentClaim(input, sensitiveClaim.id);
  const missingResponse = findDependentClaim(input, 'SYN-MISSING');

  assert.equal(hiddenResponse.status, 404);
  assert.deepEqual(hiddenResponse, missingResponse);
  assert.throws(
    () => findDependentClaim({ ...input, authenticated: false }, routineClaim.id),
    /Unauthorized/
  );
  assert.throws(
    () => listDependentClaims({ ...input, subscriber: false }),
    /Forbidden/
  );
});
