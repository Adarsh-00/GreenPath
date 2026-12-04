// for manually test modules before pushing on git

import environmentDomainModel from '../data/environmentModel.js';
import userState from './userState.js';
import { generateCandidate } from '../candidate_handlers/generateCandidates.js';
import { rankCandidates } from '../candidate_handlers/rankCandidates.js';
import { selectCandidates } from '../candidate_handlers/selectCandidates.js';

const candidates = generateCandidate(userState, environmentDomainModel);
// console.log(candidates)
console.log("\n" + candidates.length)

const rankedCandidates = candidates.map(
    (candidate) => rankCandidates(candidate, userState)
);
// console.log(rankedCandidates);

const intervention = [];
const selectedThree = selectCandidates(rankedCandidates, intervention);
console.log(selectedThree);