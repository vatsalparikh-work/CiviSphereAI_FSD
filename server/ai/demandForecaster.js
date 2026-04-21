// AI Demand Forecasting Module
// Time-series analysis with seasonal decomposition for resource demand prediction

const forecastDemand = (historicalData, forecastDays = 30) => {
  if (!historicalData || historicalData.length < 7) {
    return generateDefaultForecast(forecastDays);
  }

  const values = historicalData.map(d => d.count || d.value || 0);
  const trend = calculateTrend(values);
  const seasonality = detectSeasonality(values);
  const forecast = [];

  for (let i = 0; i < forecastDays; i++) {
    const trendValue = trend.slope * (values.length + i) + trend.intercept;
    const seasonalFactor = seasonality[i % seasonality.length] || 1;
    const predicted = Math.max(0, Math.round(trendValue * seasonalFactor));
    
    forecast.push({
      day: i + 1,
      date: new Date(Date.now() + i * 86400000).toISOString().split('T')[0],
      predicted,
      confidence: Math.max(0.5, 1 - (i * 0.02)),
      lowerBound: Math.round(predicted * 0.8),
      upperBound: Math.round(predicted * 1.2),
    });
  }

  return { forecast, trend: trend.slope > 0 ? 'increasing' : 'decreasing', seasonalPattern: seasonality.length > 1 };
};

const calculateTrend = (values) => {
  const n = values.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  for (let i = 0; i < n; i++) {
    sumX += i; sumY += values[i]; sumXY += i * values[i]; sumX2 += i * i;
  }
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX) || 0;
  const intercept = (sumY - slope * sumX) / n || 0;
  return { slope, intercept };
};

const detectSeasonality = (values) => {
  const period = 7; // Weekly
  const seasonal = [];
  for (let i = 0; i < period; i++) {
    let sum = 0, count = 0;
    for (let j = i; j < values.length; j += period) {
      sum += values[j]; count++;
    }
    const avg = count > 0 ? sum / count : 1;
    const overallAvg = values.reduce((a, b) => a + b, 0) / values.length || 1;
    seasonal.push(avg / overallAvg);
  }
  return seasonal;
};

const generateDefaultForecast = (days) => {
  const forecast = [];
  for (let i = 0; i < days; i++) {
    forecast.push({
      day: i + 1,
      date: new Date(Date.now() + i * 86400000).toISOString().split('T')[0],
      predicted: Math.floor(Math.random() * 20) + 10,
      confidence: 0.6,
      lowerBound: 5,
      upperBound: 35,
    });
  }
  return { forecast, trend: 'stable', seasonalPattern: false };
};

const analyzeSeasonalDemand = (data) => {
  const monthly = {};
  data.forEach(item => {
    const month = new Date(item.date || item.createdAt).getMonth();
    monthly[month] = (monthly[month] || 0) + (item.count || 1);
  });

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map((name, i) => ({ month: name, demand: monthly[i] || 0 }));
};

module.exports = { forecastDemand, analyzeSeasonalDemand };
