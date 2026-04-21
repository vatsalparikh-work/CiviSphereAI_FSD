// AI Matching Engine - Donor-Needy Matching Algorithm
// Uses weighted scoring based on distance, category match, urgency, trust score, and availability

const matchDonorToRequest = (resources, request, maxResults = 5) => {
  const weights = { categoryMatch: 30, distance: 25, urgency: 20, trustScore: 15, freshness: 10 };
  
  const scored = resources.map(resource => {
    let score = 0;
    
    // Category match
    if (resource.category === request.category) score += weights.categoryMatch;
    
    // Distance scoring (closer = higher score)
    if (resource.location?.coordinates && request.location?.coordinates) {
      const dist = haversineDistance(resource.location.coordinates, request.location.coordinates);
      score += Math.max(0, weights.distance * (1 - dist / 50)); // 50km max
    }
    
    // Urgency boost
    const urgencyMultiplier = { critical: 1.5, high: 1.3, medium: 1.0, low: 0.8 };
    score *= urgencyMultiplier[request.urgency] || 1;
    
    // Trust score of owner
    if (resource.owner?.trustScore) {
      score += (resource.owner.trustScore / 100) * weights.trustScore;
    }
    
    // Freshness (newer listings score higher)
    const daysOld = (Date.now() - new Date(resource.createdAt)) / (1000 * 60 * 60 * 24);
    score += Math.max(0, weights.freshness * (1 - daysOld / 30));
    
    return { resource, score: Math.round(score * 100) / 100, distance: 0 };
  });
  
  return scored.sort((a, b) => b.score - a.score).slice(0, maxResults);
};

const haversineDistance = (coord1, coord2) => {
  const [lon1, lat1] = coord1;
  const [lon2, lat2] = coord2;
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

module.exports = { matchDonorToRequest, haversineDistance };
