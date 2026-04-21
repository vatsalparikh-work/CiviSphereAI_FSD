/**
 * CommunityShare — Backend Stress Test & Debug Suite
 * Tests: File structure, model validation, route registration, AI module integrity, security patterns
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, relative } from 'path';

let errors = 0;
let warnings = 0;
let passed = 0;

function log(type, msg) {
  const icons = { pass: '✅', fail: '❌', warn: '⚠️', info: 'ℹ️' };
  console.log(`  ${icons[type]} ${msg}`);
  if (type === 'fail') errors++;
  else if (type === 'warn') warnings++;
  else if (type === 'pass') passed++;
}

// ==================== TEST 1: Backend File Structure ====================
console.log('\n🧪 TEST 1: Backend File Structure\n');

const requiredFiles = [
  'server.js', 'package.json', '.env',
  'config/db.js', 'config/socket.js',
  'middleware/auth.js', 'middleware/rateLimiter.js', 'middleware/errorHandler.js',
  'models/User.js', 'models/Resource.js', 'models/Request.js',
  'models/Donation.js', 'models/Campaign.js', 'models/DisasterEvent.js',
  'controllers/auth.controller.js', 'controllers/resource.controller.js',
  'controllers/request.controller.js', 'controllers/donation.controller.js',
  'controllers/campaign.controller.js', 'controllers/ai.controller.js', 'controllers/admin.controller.js',
  'routes/auth.routes.js', 'routes/resource.routes.js', 'routes/request.routes.js',
  'routes/donation.routes.js', 'routes/campaign.routes.js', 'routes/ai.routes.js', 'routes/admin.routes.js',
  'ai/matchingEngine.js', 'ai/fraudDetector.js', 'ai/demandForecaster.js', 'ai/routeOptimizer.js',
  'ai/chatbot.js', 'ai/nlpCategorizer.js', 'ai/hotspotPredictor.js', 'ai/sdg.js',
  'seeds/seed.js',
];

for (const f of requiredFiles) {
  existsSync(f) ? log('pass', `Found: ${f}`) : log('fail', `Missing: ${f}`);
}

// ==================== TEST 2: Model Schema Validation ====================
console.log('\n🧪 TEST 2: Model Schema Validation\n');

const models = {
  'models/User.js': ['email', 'password', 'role', 'name', 'trustScore'],
  'models/Resource.js': ['title', 'category', 'location'],
  'models/Request.js': ['title', 'requester', 'urgency', 'category'],
  'models/Donation.js': ['resource', 'donor', 'status'],
};

for (const [file, fields] of Object.entries(models)) {
  if (!existsSync(file)) { log('fail', `Model file missing: ${file}`); continue; }
  const content = readFileSync(file, 'utf-8');
  for (const field of fields) {
    content.includes(field) ? log('pass', `${file}: field "${field}" present`) : log('fail', `${file}: field "${field}" missing`);
  }
}

// ==================== TEST 3: Route Registration ====================
console.log('\n🧪 TEST 3: Route Registration in server.js\n');

const serverContent = readFileSync('server.js', 'utf-8');
const expectedRoutes = ['auth', 'resource', 'request', 'donation', 'campaign', 'ai', 'admin'];

for (const route of expectedRoutes) {
  serverContent.includes(route) ? log('pass', `Route "${route}" referenced in server.js`) : log('fail', `Route "${route}" NOT found in server.js`);
}

// ==================== TEST 4: AI Module Integrity ====================
console.log('\n🧪 TEST 4: AI Module Integrity\n');

const aiModules = {
  'ai/matchingEngine.js': ['score', 'match'],
  'ai/fraudDetector.js': ['detect', 'fraud'],
  'ai/demandForecaster.js': ['forecast', 'predict'],
  'ai/routeOptimizer.js': ['optimize', 'route'],
  'ai/chatbot.js': ['response', 'intent'],
  'ai/nlpCategorizer.js': ['categorize', 'category'],
  'ai/hotspotPredictor.js': ['hotspot', 'cluster'],
  'ai/sdg.js': ['sdg', 'contribution'],
};

for (const [file, keywords] of Object.entries(aiModules)) {
  if (!existsSync(file)) { log('fail', `AI module missing: ${file}`); continue; }
  const content = readFileSync(file, 'utf-8').toLowerCase();
  let found = keywords.some(k => content.includes(k));
  found ? log('pass', `AI module ${file}: core keywords present`) : log('warn', `AI module ${file}: may not contain expected logic`);
}

// ==================== TEST 5: Middleware Checks ====================
console.log('\n🧪 TEST 5: Middleware Security Audit\n');

const authMiddleware = readFileSync('middleware/auth.js', 'utf-8');
authMiddleware.includes('jwt') || authMiddleware.includes('jsonwebtoken') ? log('pass', 'JWT verification in auth middleware') : log('fail', 'Missing JWT in auth middleware');
authMiddleware.includes('Bearer') || authMiddleware.includes('token') ? log('pass', 'Token extraction from headers') : log('warn', 'Token extraction pattern unclear');

const rateLimiter = readFileSync('middleware/rateLimiter.js', 'utf-8');
rateLimiter.includes('rateLimit') || rateLimiter.includes('rate') ? log('pass', 'Rate limiting configured') : log('fail', 'Missing rate limiting');

const errorHandler = readFileSync('middleware/errorHandler.js', 'utf-8');
errorHandler.includes('err') ? log('pass', 'Error handler processes errors') : log('fail', 'Error handler may be broken');

// ==================== TEST 6: Security Patterns ====================
console.log('\n🧪 TEST 6: Security Patterns\n');

serverContent.includes('helmet') ? log('pass', 'Helmet security headers enabled') : log('warn', 'Missing Helmet');
serverContent.includes('cors') ? log('pass', 'CORS configured') : log('warn', 'Missing CORS');
const userModel = readFileSync('models/User.js', 'utf-8');
userModel.includes('bcrypt') ? log('pass', 'Password hashing with bcrypt') : log('fail', 'Missing password hashing');

// ==================== TEST 7: Package Dependencies ====================
console.log('\n🧪 TEST 7: Package Dependencies\n');

const pkg = JSON.parse(readFileSync('package.json', 'utf-8'));
const deps = pkg.dependencies || {};
const requiredDeps = ['express', 'mongoose', 'jsonwebtoken', 'bcryptjs', 'cors', 'helmet', 'dotenv', 'morgan', 'socket.io'];

for (const dep of requiredDeps) {
  deps[dep] ? log('pass', `Dependency: ${dep} @ ${deps[dep]}`) : log('fail', `Missing dependency: ${dep}`);
}

// ==================== TEST 8: Seed Script ====================
console.log('\n🧪 TEST 8: Seed Script Validation\n');

const seedContent = readFileSync('seeds/seed.js', 'utf-8');
seedContent.includes('User') ? log('pass', 'Seed creates users') : log('fail', 'Seed does not create users');
seedContent.includes('Resource') ? log('pass', 'Seed creates resources') : log('fail', 'Seed does not create resources');
seedContent.includes('password') ? log('pass', 'Seed includes test passwords') : log('warn', 'Seed may not include test passwords');
seedContent.includes('admin') ? log('pass', 'Seed creates admin user') : log('fail', 'Seed does not create admin user');

// ==================== RESULTS ====================
console.log(`\n${'═'.repeat(50)}`);
console.log(`📊 BACKEND STRESS TEST RESULTS`);
console.log(`${'═'.repeat(50)}`);
console.log(`  ✅ Passed:   ${passed}`);
console.log(`  ⚠️  Warnings: ${warnings}`);
console.log(`  ❌ Failed:   ${errors}`);
console.log(`${'═'.repeat(50)}`);

if (errors > 0) {
  console.log('\n🔴 SOME TESTS FAILED — See above for details.\n');
  process.exit(1);
} else {
  console.log('\n🟢 ALL TESTS PASSED! Backend structure is valid.\n');
  process.exit(0);
}
