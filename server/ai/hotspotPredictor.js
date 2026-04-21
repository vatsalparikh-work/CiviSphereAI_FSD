// Hotspot Prediction Module
// Density-based spatial clustering for identifying high-demand areas

const predictHotspots = (dataPoints, gridSize = 0.01) => {
  if (!dataPoints || dataPoints.length === 0) return { hotspots: [], grid: [] };

  const grid = {};
  
  dataPoints.forEach(point => {
    const lat = Math.floor(point.lat / gridSize) * gridSize;
    const lng = Math.floor(point.lng / gridSize) * gridSize;
    const key = `${lat},${lng}`;
    
    if (!grid[key]) {
      grid[key] = { lat: lat + gridSize / 2, lng: lng + gridSize / 2, count: 0, urgencySum: 0, items: [] };
    }
    grid[key].count++;
    grid[key].urgencySum += getUrgencyValue(point.urgency);
    grid[key].items.push(point);
  });

  const cells = Object.values(grid);
  const avgCount = cells.reduce((s, c) => s + c.count, 0) / cells.length;
  const stdDev = Math.sqrt(cells.reduce((s, c) => s + (c.count - avgCount) ** 2, 0) / cells.length);

  const hotspots = cells
    .filter(c => c.count > avgCount + stdDev * 0.5)
    .map(c => ({
      lat: c.lat,
      lng: c.lng,
      intensity: Math.min(1, c.count / (avgCount + 2 * stdDev)),
      count: c.count,
      avgUrgency: c.urgencySum / c.count,
      type: c.urgencySum / c.count > 2 ? 'critical' : c.count > avgCount + stdDev ? 'high' : 'moderate',
      radius: Math.min(2000, c.count * 200),
    }))
    .sort((a, b) => b.intensity - a.intensity);

  return {
    hotspots: hotspots.slice(0, 20),
    totalPoints: dataPoints.length,
    avgDensity: Math.round(avgCount * 100) / 100,
    grid: cells.map(c => ({ lat: c.lat, lng: c.lng, weight: c.count })),
  };
};

const getUrgencyValue = (urgency) => {
  const map = { critical: 4, high: 3, medium: 2, low: 1 };
  return map[urgency] || 1;
};

// SDG Contribution Estimator
const estimateSDGContribution = (donation) => {
  const sdgMapping = {
    food: [{ goal: 1, contribution: 0.3 }, { goal: 2, contribution: 0.8 }, { goal: 3, contribution: 0.2 }, { goal: 12, contribution: 0.5 }],
    clothing: [{ goal: 1, contribution: 0.3 }, { goal: 10, contribution: 0.2 }, { goal: 12, contribution: 0.6 }],
    electronics: [{ goal: 4, contribution: 0.4 }, { goal: 9, contribution: 0.3 }, { goal: 12, contribution: 0.5 }],
    books: [{ goal: 4, contribution: 0.8 }, { goal: 10, contribution: 0.3 }],
    medical: [{ goal: 3, contribution: 0.8 }, { goal: 10, contribution: 0.2 }],
    education: [{ goal: 4, contribution: 0.9 }, { goal: 5, contribution: 0.3 }, { goal: 10, contribution: 0.4 }],
    furniture: [{ goal: 1, contribution: 0.2 }, { goal: 11, contribution: 0.3 }, { goal: 12, contribution: 0.4 }],
    toys: [{ goal: 3, contribution: 0.2 }, { goal: 4, contribution: 0.3 }, { goal: 10, contribution: 0.2 }],
    tools: [{ goal: 8, contribution: 0.4 }, { goal: 9, contribution: 0.3 }, { goal: 12, contribution: 0.3 }],
  };

  const contributions = sdgMapping[donation.category] || [{ goal: 12, contribution: 0.3 }];
  const quantity = donation.quantity || 1;

  return contributions.map(c => ({
    goal: c.goal,
    name: getSDGName(c.goal),
    contribution: Math.round(c.contribution * quantity * 100) / 100,
  }));
};

const getSDGName = (goal) => {
  const names = {
    1: 'No Poverty', 2: 'Zero Hunger', 3: 'Good Health', 4: 'Quality Education',
    5: 'Gender Equality', 6: 'Clean Water', 7: 'Affordable Energy', 8: 'Decent Work',
    9: 'Innovation', 10: 'Reduced Inequalities', 11: 'Sustainable Cities',
    12: 'Responsible Consumption', 13: 'Climate Action', 14: 'Life Below Water',
    15: 'Life on Land', 16: 'Peace & Justice', 17: 'Partnerships',
  };
  return names[goal] || `SDG ${goal}`;
};

const estimateCarbonSavings = (category, quantity = 1) => {
  const carbonPerItem = {
    food: 2.5, clothing: 3.3, electronics: 20, furniture: 47, books: 1.2,
    medical: 1.0, education: 0.5, toys: 2.0, tools: 5.0, other: 1.5,
  };
  return Math.round((carbonPerItem[category] || 1.5) * quantity * 100) / 100;
};

module.exports = { predictHotspots, estimateSDGContribution, estimateCarbonSavings };
