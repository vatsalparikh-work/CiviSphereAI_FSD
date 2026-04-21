// AI Chatbot Assistant Module
// Rule-based NLP with intent classification and contextual responses

const intents = {
  greet: { patterns: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'namaste'], responses: ['Hello! 👋 Welcome to CommunityShare. How can I help you today?', 'Hi there! I\'m your CommunityShare assistant. What would you like to do?', 'Namaste! 🙏 I\'m here to help you with donations, requests, and community support.'] },
  donate: { patterns: ['donate', 'give', 'contribute', 'share', 'offer', 'surplus'], responses: ['Great! To donate items, go to **Resource Sharing → Donate Items**. You can list food, clothing, electronics, books, and more! 🎁', 'That\'s wonderful! Navigate to the Donate section and fill in the item details. Our AI will match you with people in need nearby.'] },
  request: { patterns: ['need', 'request', 'require', 'help', 'want', 'looking for'], responses: ['I can help you find resources! Go to **Resource Sharing → Request Items** and describe what you need. Our AI matching engine will find the best donors near you. 🔍', 'Sure! Create a request with the category and urgency level. We\'ll match you with available resources in your area.'] },
  volunteer: { patterns: ['volunteer', 'help out', 'contribute time', 'pickup', 'deliver'], responses: ['Thank you for wanting to volunteer! 🙌 Head to the **Volunteer Dashboard** to see pickup schedules and donation drives in your area.', 'You can sign up as a volunteer to help with pickups, deliveries, and community events. Check the Volunteer section!'] },
  emergency: { patterns: ['emergency', 'disaster', 'urgent', 'flood', 'fire', 'crisis'], responses: ['🚨 For emergencies, go to **Disaster Relief Mode** immediately. You can report an emergency, request urgent resources, or volunteer for disaster response.', 'If this is an emergency, please use the Disaster Relief section. You can also call local emergency services for immediate help.'] },
  ngo: { patterns: ['ngo', 'organization', 'campaign', 'drive', 'corporate', 'csr'], responses: ['NGOs and corporate partners can manage campaigns, donation drives, and ESG reporting from their dedicated dashboards. 🏢', 'For organizational partnerships, explore the NGO/CSR Dashboard for campaign management and impact analytics.'] },
  impact: { patterns: ['impact', 'analytics', 'sdg', 'carbon', 'statistics', 'report'], responses: ['Check the **Analytics Dashboard** for real-time impact metrics including donations, carbon savings, SDG contributions, and community leaderboards! 📊', 'Your personal impact is tracked automatically. Visit Analytics to see how many people you\'ve helped and your environmental impact.'] },
  gamification: { patterns: ['badge', 'points', 'streak', 'rank', 'reward', 'level', 'achievement'], responses: ['🏅 Earn badges and points by donating, volunteering, and helping your community! Check the Gamification section for your progress.', 'Keep your donation streak going to earn special badges! You can see leaderboards and compete with your locality.'] },
  map: { patterns: ['map', 'nearby', 'location', 'find', 'where', 'around me'], responses: ['🗺️ Our Smart Map shows nearby resources, volunteers, NGOs, and urgent requests. Enable location access for the best experience!', 'Use the Hyperlocal Smart Map to find resources within your area. You can filter by category and see real-time availability.'] },
  fallback: { patterns: [], responses: ['I\'m not sure I understand. Could you try rephrasing? You can ask about donations, requests, volunteering, emergencies, or analytics.', 'I didn\'t quite catch that. Try asking about: donating items, requesting help, volunteering, or checking your impact stats!'] },
};

const processMessage = (message) => {
  const lower = message.toLowerCase().trim();
  let bestIntent = 'fallback';
  let maxMatches = 0;

  for (const [intent, data] of Object.entries(intents)) {
    const matches = data.patterns.filter(p => lower.includes(p)).length;
    if (matches > maxMatches) {
      maxMatches = matches;
      bestIntent = intent;
    }
  }

  const responses = intents[bestIntent].responses;
  const response = responses[Math.floor(Math.random() * responses.length)];

  const suggestions = getSuggestions(bestIntent);

  return { intent: bestIntent, response, suggestions, confidence: maxMatches > 0 ? Math.min(0.95, 0.5 + maxMatches * 0.15) : 0.3 };
};

const getSuggestions = (intent) => {
  const map = {
    greet: ['How to donate?', 'I need help', 'Volunteer opportunities', 'View map'],
    donate: ['What can I donate?', 'Schedule pickup', 'View my donations'],
    request: ['Check request status', 'Find nearby resources', 'Emergency help'],
    volunteer: ['View schedules', 'Join a campaign', 'My volunteer hours'],
    emergency: ['Report emergency', 'Find shelters', 'Volunteer for relief'],
    fallback: ['Donate items', 'Request help', 'Volunteer', 'View analytics'],
  };
  return map[intent] || map.fallback;
};

module.exports = { processMessage };
