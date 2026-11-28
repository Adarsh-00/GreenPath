//estimated cost (money) pr source on different usage level (only assumptions, no verified values)

const savingAssumptions = {
    currency: "INR",
    period: "month",

    monthlySavings: {
        // energyConsumption sources (high cooling/heating demand outweighs steady refrigeration)
        ac: { high: 300, moderate: 150, low: 0 },
        fridge: { high: 100, moderate: 50, low: 0 },
        heater: { high: 200, moderate: 100, low: 0 },

        // foodWaste sources (high recurring embedded resource & methane impact)
        foodWaste: { high: 350, moderate: 175, low: 0 },

        // householdWaste sources (organic is frequent; e-waste is episodic)
        organic: { high: 150, moderate: 75, low: 0 },
        electronic: { high: 100, moderate: 50, low: 0 },

        // plastic sources (frequent daily items rank above periodic replacements)
        bottles: { high: 250, moderate: 125, low: 0 },
        bags: { high: 100, moderate: 50, low: 0 },
        containers: { high: 120, moderate: 60, low: 0 },
        singleUsedPlastic: { high: 250, moderate: 125, low: 0 },

        // textile sources (purchase frequency drives volume; fabric type shapes footprint)
        material: { high: 150, moderate: 75, low: 0 },
        frequency: { high: 250, moderate: 125, low: 0 },

        // transport sources (fuel vehicles carry higher direct/indirect impact than light EV use)
        car: { high: 600, moderate: 300, low: 0 },
        bike: { high: 300, moderate: 150, low: 0 },
        electric: { high: 120, moderate: 60, low: 0 },

        // waterConsumption sources
        waterWaste: { high: 200, moderate: 100, low: 0 }
    }
};

export default savingAssumptions;
/******NOTE*****/
// update as environment domain model get updated