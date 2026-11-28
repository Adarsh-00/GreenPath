// These config values being used in rankCandidates function

// Behaviour - contributaion of each domain in score calc based on 
// user's behaviour around that source (usageLevel)
export const usageLevelScores = { high: 9, moderate: 6, low: 2 };

// Goal - contributaion of each domain in score calc based on user's goal
export const goalScores = {
    energyConsumption: { save_money: 9, environment: 9, health: 5 },
    foodWaste: { save_money: 8, environment: 9, health: 5 },
    householdWaste: { save_money: 5, environment: 7, health: 7 },
    plastic: { save_money: 7, environment: 9, health: 9 },
    textile: { save_money: 6, environment: 7, health: 6 },
    transport: { save_money: 9, environment: 9, health: 7 },
    waterConsumption: { save_money: 6, environment: 8, health: 6 }
};

// Environment - contribution of each domain in score calc based on 
// it's pollution effect on environment 
export const environmentalScores = {
    energyConsumption: 8,
    foodWaste: 9,
    householdWaste: 6,
    plastic: 7,
    textile: 7,
    transport: 9,
    waterConsumption: 8
};

// Feasibility - contribution of each domain in score calc based on 
// how easily user can adopt eco friendly habbit (picked from usage level of sources)
export const feasibilityScores = {
    high: 6,
    moderate: 8,
    low: 9
};

// Weights value for score huristic (rankCandidate.js)
export const weights = {
    behaviour: 3,
    goals: 2,
    environment: 1.5,
    finance: 1.5,
    feasibility: 0.5,
    feedback: 1.5
}

/******NOTE*****/
// update as environment domain model get updated