import userState from "../recommendation_system/temp/userState.js";
import environmentDomainModel from "../recommendation_system/data/environmentModel.js";
import { generateCandidate } from "../recommendation_system/candidate_handlers/generateCandidates.js";
import { rankCandidates } from "../recommendation_system/candidate_handlers/rankCandidates.js";
import assert from 'node:assert/strict';

//Test for generateCandidates.js module
const expectedCandidateLength = 8 // Expected number of candidates

const candidates = generateCandidate(userState, environmentDomainModel) //Execute candidate generation

// Test 1: Check output type
assert.ok(
    Array.isArray(candidates),
    'Candidate generation should return an array'
);
// Test 2: Check array length
assert.equal(
    candidates.length,
    expectedCandidateLength,
    `Expected ${expectedCandidateLength} candidates in candidates, received ${candidates.length}`
);

//Test for rankCandidates.js module

const expectedRankedCandidateLength = 8 // Expected number of candidates

const rankedCandidates = candidates.map(
    (candidate) => rankCandidates(candidate, userState)
);

assert.ok(
    Array.isArray(rankedCandidates),
    'Candidate ranked should be in array'
);

assert.equal(
    rankedCandidates.length,
    expectedRankedCandidateLength,
    `Expected ${expectedRankedCandidateLength} candidates in ranked, received ${candidates.length}`
);

assert.ok(
    rankedCandidates.every(candidate => candidate.metadata.score > 0),
    'Every candidate must have a non-zero score'
);

console.log('Candidate generation tests passed!');