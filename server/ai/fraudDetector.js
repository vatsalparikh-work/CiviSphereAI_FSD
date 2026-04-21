// AI Fraud Detection Module
// Uses statistical anomaly detection and behavioral pattern analysis

const analyzeFraudRisk = (user, activity) => {
  let riskScore = 0;
  const flags = [];

  // Check rapid request creation (more than 5 in an hour)
  if (activity.requestsLastHour > 5) {
    riskScore += 25;
    flags.push('rapid_requests');
  }

  // Check duplicate descriptions
  if (activity.duplicateDescriptions > 2) {
    riskScore += 20;
    flags.push('duplicate_content');
  }

  // Low trust score with high-value requests
  if (user.trustScore < 30 && activity.highValueRequests > 3) {
    riskScore += 30;
    flags.push('low_trust_high_value');
  }

  // New account with immediate high activity
  const accountAge = (Date.now() - new Date(user.createdAt)) / (1000 * 60 * 60 * 24);
  if (accountAge < 7 && activity.totalRequests > 10) {
    riskScore += 20;
    flags.push('new_account_spike');
  }

  // Geographic anomaly (requests from widely different locations)
  if (activity.locationVariance > 100) {
    riskScore += 15;
    flags.push('geographic_anomaly');
  }

  // Multiple unfulfilled requests
  if (activity.cancelledRequests > 5) {
    riskScore += 10;
    flags.push('high_cancellation');
  }

  return {
    riskScore: Math.min(riskScore, 100),
    riskLevel: riskScore > 70 ? 'critical' : riskScore > 50 ? 'high' : riskScore > 25 ? 'medium' : 'low',
    flags,
    recommendation: riskScore > 70 ? 'block' : riskScore > 50 ? 'review' : riskScore > 25 ? 'monitor' : 'clear',
  };
};

const detectDuplicateRequest = (newRequest, existingRequests) => {
  const threshold = 0.7;
  const duplicates = [];

  for (const existing of existingRequests) {
    const similarity = calculateTextSimilarity(
      `${newRequest.title} ${newRequest.description}`,
      `${existing.title} ${existing.description}`
    );
    if (similarity > threshold) {
      duplicates.push({ request: existing, similarity: Math.round(similarity * 100) });
    }
  }

  return { isDuplicate: duplicates.length > 0, duplicates };
};

const calculateTextSimilarity = (text1, text2) => {
  const words1 = new Set(text1.toLowerCase().split(/\s+/));
  const words2 = new Set(text2.toLowerCase().split(/\s+/));
  const intersection = new Set([...words1].filter(w => words2.has(w)));
  const union = new Set([...words1, ...words2]);
  return intersection.size / union.size;
};

module.exports = { analyzeFraudRisk, detectDuplicateRequest };
