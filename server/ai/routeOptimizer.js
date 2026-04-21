// AI Route Optimization Module
// Greedy nearest-neighbor with priority weighting for pickup/delivery routes

const optimizeRoute = (startPoint, destinations) => {
  if (!destinations || destinations.length === 0) return { route: [], totalDistance: 0 };

  const scored = destinations.map(d => ({
    ...d,
    priorityWeight: getPriorityWeight(d.urgency),
  }));

  // Sort by priority first, then optimize within priority groups
  scored.sort((a, b) => b.priorityWeight - a.priorityWeight);

  const route = [];
  const visited = new Set();
  let current = startPoint;
  let totalDistance = 0;

  while (visited.size < scored.length) {
    let nearest = null;
    let nearestDist = Infinity;
    let nearestIdx = -1;

    for (let i = 0; i < scored.length; i++) {
      if (visited.has(i)) continue;
      const dist = haversine(current, scored[i].coordinates) / scored[i].priorityWeight;
      if (dist < nearestDist) {
        nearestDist = dist;
        nearest = scored[i];
        nearestIdx = i;
      }
    }

    if (nearest) {
      const actualDist = haversine(current, nearest.coordinates);
      visited.add(nearestIdx);
      route.push({
        ...nearest,
        order: route.length + 1,
        distanceFromPrev: Math.round(actualDist * 100) / 100,
        estimatedTime: Math.round((actualDist / 30) * 60), // assuming 30 km/h avg
      });
      totalDistance += actualDist;
      current = nearest.coordinates;
    }
  }

  return {
    route,
    totalDistance: Math.round(totalDistance * 100) / 100,
    totalTime: Math.round((totalDistance / 30) * 60),
    stopsCount: route.length,
  };
};

const haversine = (coord1, coord2) => {
  const [lon1, lat1] = coord1;
  const [lon2, lat2] = coord2;
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const getPriorityWeight = (urgency) => {
  const weights = { critical: 3.0, high: 2.0, medium: 1.0, low: 0.5 };
  return weights[urgency] || 1.0;
};

module.exports = { optimizeRoute };
