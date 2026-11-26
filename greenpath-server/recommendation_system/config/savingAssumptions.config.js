//estimated cost (money) pr source on different usage level (only assumptions, no verified values)

const savingAssumptions = {
    currency: "INR",
    period: "month",

    monthlySavings: {
        ac: { high: 300, moderate: 150, low: 0 },
        fridge: { high: 100, moderate: 50, low: 0 },
        heater: { high: 200, moderate: 100, low: 0 },
        bottles: { high: 300, moderate: 150, low: 0 },
        packaging: { high: 150, moderate: 75, low: 0 },
        bags: { high: 100, moderate: 50, low: 0 },
        motorcycle: { high: 300, moderate: 150, low: 0 },
        car: { high: 600, moderate: 300, low: 0 },
        shower: { high: 50, moderate: 25, low: 0 },
        laundry: { high: 50, moderate: 25, low: 0 }
    }
};

/******NOTE*****/
// some sources are still missing and some have typo, add them and their respective cost
// make sure to match them from envdomain model
export default savingAssumptions;