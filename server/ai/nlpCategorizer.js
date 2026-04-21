// NLP Auto-Categorization Module
// TF-IDF inspired keyword categorization for resources and requests

const categoryKeywords = {
  food: ['food', 'meal', 'rice', 'wheat', 'dal', 'vegetables', 'fruits', 'groceries', 'cooking', 'kitchen', 'bread', 'milk', 'water', 'nutrition', 'snacks', 'canned', 'packaged', 'ration', 'tiffin', 'lunch', 'dinner'],
  clothing: ['clothing', 'clothes', 'shirt', 'pants', 'dress', 'shoes', 'jacket', 'sweater', 'socks', 'blanket', 'winter', 'coat', 'saree', 'kurta', 'uniform', 'fabric', 'garment', 'wear'],
  electronics: ['electronics', 'phone', 'laptop', 'computer', 'tablet', 'charger', 'cable', 'battery', 'printer', 'monitor', 'keyboard', 'mouse', 'headphones', 'speaker', 'device', 'gadget', 'tv', 'radio'],
  furniture: ['furniture', 'chair', 'table', 'desk', 'bed', 'mattress', 'sofa', 'shelf', 'cabinet', 'cupboard', 'almirah', 'stool', 'bench', 'rack', 'wardrobe'],
  books: ['book', 'books', 'textbook', 'novel', 'magazine', 'notebook', 'pen', 'pencil', 'stationery', 'study', 'reading', 'library', 'education', 'school', 'college', 'syllabus', 'exam'],
  medical: ['medical', 'medicine', 'health', 'doctor', 'hospital', 'pharmacy', 'tablet', 'syrup', 'bandage', 'first aid', 'wheelchair', 'crutch', 'oxygen', 'sanitizer', 'mask', 'ppe', 'vaccine'],
  education: ['education', 'school', 'tuition', 'teaching', 'learn', 'course', 'training', 'skill', 'workshop', 'certificate', 'degree', 'scholarship', 'mentor', 'tutoring', 'class'],
  toys: ['toy', 'toys', 'game', 'puzzle', 'doll', 'car', 'ball', 'play', 'children', 'kids', 'baby', 'infant', 'sports', 'cricket', 'football'],
  tools: ['tool', 'tools', 'hammer', 'drill', 'screwdriver', 'plier', 'wrench', 'saw', 'paint', 'brush', 'ladder', 'rope', 'wire', 'equipment', 'machine', 'sewing'],
};

const categorize = (text) => {
  const lower = text.toLowerCase();
  const words = lower.split(/\s+/);
  const scores = {};

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    let score = 0;
    for (const keyword of keywords) {
      if (lower.includes(keyword)) {
        score += keyword.length > 4 ? 2 : 1;
      }
    }
    if (score > 0) scores[category] = score;
  }

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (sorted.length === 0) return { category: 'other', confidence: 0.3, alternatives: [] };

  const maxScore = sorted[0][1];
  const totalScore = sorted.reduce((sum, [, s]) => sum + s, 0);

  return {
    category: sorted[0][0],
    confidence: Math.min(0.95, maxScore / (totalScore || 1)),
    alternatives: sorted.slice(1, 3).map(([cat, s]) => ({ category: cat, confidence: Math.round((s / totalScore) * 100) / 100 })),
  };
};

const extractTags = (text) => {
  const lower = text.toLowerCase();
  const tags = new Set();
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (lower.includes(keyword)) tags.add(keyword);
    }
  }
  return [...tags].slice(0, 10);
};

module.exports = { categorize, extractTags };
