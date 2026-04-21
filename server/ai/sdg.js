/**
 * SDG (Sustainable Development Goals) Contribution Estimator
 * Maps resource categories to UN SDG goals and estimates contribution scores
 */

const SDG_MAPPINGS = {
  food: [
    { goal: 1, name: 'No Poverty', weight: 0.6 },
    { goal: 2, name: 'Zero Hunger', weight: 1.0 },
    { goal: 3, name: 'Good Health', weight: 0.4 },
    { goal: 12, name: 'Responsible Consumption', weight: 0.7 },
  ],
  clothing: [
    { goal: 1, name: 'No Poverty', weight: 0.8 },
    { goal: 10, name: 'Reduced Inequalities', weight: 0.6 },
    { goal: 12, name: 'Responsible Consumption', weight: 0.9 },
  ],
  electronics: [
    { goal: 4, name: 'Quality Education', weight: 0.8 },
    { goal: 10, name: 'Reduced Inequalities', weight: 0.6 },
    { goal: 12, name: 'Responsible Consumption', weight: 0.7 },
  ],
  books: [
    { goal: 4, name: 'Quality Education', weight: 1.0 },
    { goal: 10, name: 'Reduced Inequalities', weight: 0.5 },
  ],
  medical: [
    { goal: 3, name: 'Good Health', weight: 1.0 },
    { goal: 1, name: 'No Poverty', weight: 0.4 },
    { goal: 10, name: 'Reduced Inequalities', weight: 0.5 },
  ],
  furniture: [
    { goal: 1, name: 'No Poverty', weight: 0.5 },
    { goal: 11, name: 'Sustainable Cities', weight: 0.6 },
    { goal: 12, name: 'Responsible Consumption', weight: 0.8 },
  ],
  toys: [
    { goal: 4, name: 'Quality Education', weight: 0.5 },
    { goal: 10, name: 'Reduced Inequalities', weight: 0.4 },
    { goal: 12, name: 'Responsible Consumption', weight: 0.6 },
  ],
  other: [
    { goal: 11, name: 'Sustainable Cities', weight: 0.4 },
    { goal: 12, name: 'Responsible Consumption', weight: 0.5 },
    { goal: 13, name: 'Climate Action', weight: 0.3 },
  ],
};

/**
 * Estimate SDG contributions from a list of donations or resources
 * @param {Array} resources - Array of { category, quantity } objects
 * @returns {Object} SDG contribution summary
 */
function estimateSDGContributions(resources = []) {
  const sdgScores = {};

  for (const resource of resources) {
    const category = (resource.category || 'other').toLowerCase();
    const quantity = resource.quantity || 1;
    const mappings = SDG_MAPPINGS[category] || SDG_MAPPINGS.other;

    for (const mapping of mappings) {
      if (!sdgScores[mapping.goal]) {
        sdgScores[mapping.goal] = {
          goal: mapping.goal,
          name: mapping.name,
          totalScore: 0,
          contributions: 0,
        };
      }
      sdgScores[mapping.goal].totalScore += mapping.weight * quantity;
      sdgScores[mapping.goal].contributions += 1;
    }
  }

  // Normalize scores to percentage (0-100)
  const maxScore = Math.max(...Object.values(sdgScores).map(s => s.totalScore), 1);
  for (const key of Object.keys(sdgScores)) {
    sdgScores[key].percentage = Math.round((sdgScores[key].totalScore / maxScore) * 100);
  }

  return {
    goals: Object.values(sdgScores).sort((a, b) => b.totalScore - a.totalScore),
    totalContributions: resources.length,
    topGoal: Object.values(sdgScores).sort((a, b) => b.totalScore - a.totalScore)[0] || null,
  };
}

/**
 * Estimate carbon savings from resource donations
 * @param {Array} resources - Array of { category, quantity, weight } objects
 * @returns {Object} Carbon savings estimate
 */
function estimateCarbonSavings(resources = []) {
  const CARBON_FACTORS = {
    food: 2.5,        // kg CO2 per kg
    clothing: 15.0,   // kg CO2 per item
    electronics: 50.0, // kg CO2 per item
    books: 3.0,       // kg CO2 per item
    medical: 5.0,     // kg CO2 per item
    furniture: 80.0,  // kg CO2 per item
    toys: 8.0,        // kg CO2 per item
    other: 5.0,       // kg CO2 per item
  };

  let totalKg = 0;
  for (const resource of resources) {
    const category = (resource.category || 'other').toLowerCase();
    const quantity = resource.quantity || 1;
    const factor = CARBON_FACTORS[category] || CARBON_FACTORS.other;
    totalKg += factor * quantity;
  }

  return {
    totalKgCO2Saved: Math.round(totalKg),
    equivalentTreesPlanted: Math.round(totalKg / 21), // 1 tree absorbs ~21 kg CO2/year
    equivalentCarMiles: Math.round(totalKg / 0.404),   // 0.404 kg CO2 per mile
  };
}

module.exports = { estimateSDGContributions, estimateCarbonSavings, SDG_MAPPINGS };
