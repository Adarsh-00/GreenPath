
export function selectCandidates(rankedCandidates, interactionHistory) {
    if (rankedCandidates.length < 3) {
        return [...rankedCandidates];
    }

    const candidatesFilteredByDate = [];

    // Calculate the date 21 days ago.
    const comparisonDate = new Date();
    comparisonDate.setDate(comparisonDate.getDate() - 21);

    // Check each candidate only once.
    for (const candidate of rankedCandidates) {
        let recentlySuggested = false;

        for (const interaction of interactionHistory) {
            if (interaction.source === candidate.metadata.source) {
                const lastDateAssigned = new Date(interaction.assignedAt);

                if (lastDateAssigned > comparisonDate) {
                    recentlySuggested = true;
                    break;
                }
            }
        }

        if (!recentlySuggested) {
            candidatesFilteredByDate.push(candidate);
        }
    }
    // console.log(candidatesFilteredByDate);
    // console.log(candidatesFilteredByDate.length);

    const selectedCandidates = candidatesFilteredByDate.slice(0, 3);
    const todayDate = new Date();
    for (let candidate of selectedCandidates) {
        candidate.metadata.assignedAt = todayDate;
    }

    return selectedCandidates;
}


/************NOTE*************** */
// Module working
// ! Need for sorting based on score.
// ! Need for further modularization of the criteria of filtering candidates (selectionFilter.utils.js)