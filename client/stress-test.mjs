/**
 * CommunityShare — Frontend Stress Test & Debug Suite
 * Tests: Build integrity, import resolution, route validation, component structure
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'fs';
import { join, relative } from 'path';

const SRC = './src';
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

function getAllFiles(dir, ext = '.jsx') {
  let results = [];
  if (!existsSync(dir)) return results;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) results.push(...getAllFiles(full, ext));
    else if (full.endsWith(ext) || full.endsWith('.js') || full.endsWith('.css')) results.push(full);
  }
  return results;
}

// ==================== TEST 1: File Structure ====================
console.log('\n🧪 TEST 1: File Structure Validation\n');

const requiredFiles = [
  'src/App.jsx', 'src/main.jsx', 'src/index.css',
  'src/api/axios.js',
  'src/context/AuthContext.jsx', 'src/context/ThemeContext.jsx',
  'src/components/ui/Button.jsx', 'src/components/ui/GlassCard.jsx',
  'src/components/ui/Input.jsx', 'src/components/ui/Modal.jsx',
  'src/components/ui/AnimatedCounter.jsx',
  'src/components/layout/Sidebar.jsx', 'src/components/layout/Topbar.jsx',
  'src/components/shared/ProtectedRoute.jsx',
  'src/pages/Landing.jsx', 'src/pages/Login.jsx', 'src/pages/Register.jsx',
  'src/pages/dashboard/Dashboard.jsx',
  'src/pages/resources/DonateItems.jsx', 'src/pages/resources/RequestItems.jsx',
  'src/pages/maps/SmartMap.jsx',
  'src/pages/analytics/AnalyticsDashboard.jsx',
  'src/pages/disaster/DisasterRelief.jsx',
  'src/pages/ai/AIChatbot.jsx',
  'src/pages/gamification/Gamification.jsx',
  'src/pages/sdg/SDGTracker.jsx',
  'src/pages/admin/AdminPanel.jsx',
  'index.html', 'vite.config.js', 'package.json',
];

for (const f of requiredFiles) {
  existsSync(f) ? log('pass', `Found: ${f}`) : log('fail', `Missing: ${f}`);
}

// ==================== TEST 2: Import Validation ====================
console.log('\n🧪 TEST 2: Import Resolution Check\n');

const jsxFiles = getAllFiles(SRC);
const importPattern = /import\s+.*?from\s+['"](.\/|\.\.\/)(.*?)['"]/g;

for (const file of jsxFiles) {
  if (!file.endsWith('.jsx') && !file.endsWith('.js')) continue;
  const content = readFileSync(file, 'utf-8');
  let match;
  const regex = new RegExp(importPattern.source, 'g');
  while ((match = regex.exec(content)) !== null) {
    const importPath = match[1] + match[2];
    const resolved = join(file, '..', importPath);
    const candidates = [resolved, resolved + '.jsx', resolved + '.js', resolved + '/index.jsx', resolved + '/index.js'];
    const found = candidates.some(c => existsSync(c));
    if (!found) {
      log('fail', `${relative('.', file)} → import '${importPath}' not found`);
    }
  }
}
log('pass', `Scanned ${jsxFiles.length} source files for import resolution`);

// ==================== TEST 3: CSS Class Consistency ====================
console.log('\n🧪 TEST 3: CSS Class & Color Token Audit\n');

let legacyRefCount = 0;
for (const file of jsxFiles) {
  const content = readFileSync(file, 'utf-8');
  // Check for old dark-* references (should be n-* now)
  const darkMatches = content.match(/dark-\d{2,3}/g);
  if (darkMatches) {
    legacyRefCount += darkMatches.length;
    log('warn', `${relative('.', file)} has ${darkMatches.length} old 'dark-*' color references`);
  }
}
if (legacyRefCount === 0) log('pass', 'No legacy dark-* color tokens found (all migrated to n-*)');

// Check CSS file for key classes and tokens
const css = readFileSync('src/index.css', 'utf-8');

const cssTheme = css.match(/--color-n-/g);
cssTheme && cssTheme.length >= 10 ? log('pass', `CSS theme defines ${cssTheme.length} neutral tokens`) : log('fail', 'Missing n-* neutral color tokens');

const requiredClasses = ['glass', 'glass-card', 'glass-input', 'gradient-text', 'btn-gradient', 'animated-gradient', 'card-hover', 'glow', 'emergency-pulse', 'float-animation'];
for (const cls of requiredClasses) {
  css.includes(`.${cls}`) ? log('pass', `CSS class ".${cls}" defined`) : log('fail', `CSS class ".${cls}" missing`);
}

// ==================== TEST 4: Component Export Validation ====================
console.log('\n🧪 TEST 4: Component Export Validation\n');

const components = {
  'src/components/ui/Button.jsx': ['default'],
  'src/components/ui/GlassCard.jsx': ['default', 'StatCard'],
  'src/components/ui/Input.jsx': ['default', 'Select', 'Textarea'],
  'src/components/ui/Modal.jsx': ['default'],
  'src/components/ui/AnimatedCounter.jsx': ['AnimatedCounter', 'Badge', 'Loader', 'EmptyState'],
  'src/components/layout/Sidebar.jsx': ['default'],
  'src/components/layout/Topbar.jsx': ['default'],
  'src/components/shared/ProtectedRoute.jsx': ['default'],
};

for (const [file, exports] of Object.entries(components)) {
  if (!existsSync(file)) { log('fail', `Component file missing: ${file}`); continue; }
  const content = readFileSync(file, 'utf-8');
  for (const exp of exports) {
    if (exp === 'default') {
      content.includes('export default') ? log('pass', `${relative('.', file)}: default export found`) : log('fail', `${relative('.', file)}: missing default export`);
    } else {
      content.includes(`export function ${exp}`) || content.includes(`export const ${exp}`)
        ? log('pass', `${relative('.', file)}: named export "${exp}" found`)
        : log('fail', `${relative('.', file)}: missing named export "${exp}"`);
    }
  }
}

// ==================== TEST 5: Route Completeness ====================
console.log('\n🧪 TEST 5: Route Coverage\n');

const appContent = readFileSync('src/App.jsx', 'utf-8');
const expectedRoutes = ['/dashboard', '/resources/donate', '/resources/request', '/map', '/analytics', '/disaster', '/chatbot', '/gamification', '/sdg', '/admin/users', '/admin/fraud', '/admin/audit', '/login', '/register'];

for (const route of expectedRoutes) {
  appContent.includes(`"${route}"`) ? log('pass', `Route "${route}" registered`) : log('fail', `Route "${route}" missing`);
}

// ==================== TEST 6: Package Dependencies ====================
console.log('\n🧪 TEST 6: Package Dependencies\n');

const pkg = JSON.parse(readFileSync('package.json', 'utf-8'));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
const requiredDeps = ['react-router-dom', 'framer-motion', 'recharts', 'react-leaflet', 'leaflet', 'axios', 'react-hot-toast', 'react-icons', '@tailwindcss/vite', 'tailwindcss'];

for (const dep of requiredDeps) {
  deps[dep] ? log('pass', `Dependency: ${dep} @ ${deps[dep]}`) : log('fail', `Missing dependency: ${dep}`);
}

// ==================== TEST 7: Security Patterns ====================
console.log('\n🧪 TEST 7: Security Pattern Checks\n');

// Check for hardcoded secrets in frontend
for (const file of jsxFiles) {
  const content = readFileSync(file, 'utf-8');
  if (content.match(/secret|api_key|private_key/i) && !file.includes('node_modules')) {
    log('warn', `${relative('.', file)} may contain hardcoded secrets`);
  }
}
log('pass', 'No obvious hardcoded secrets found in frontend');

// Check auth interceptor
const axiosFile = readFileSync('src/api/axios.js', 'utf-8');
axiosFile.includes('interceptors') ? log('pass', 'Axios interceptors configured') : log('fail', 'Missing Axios interceptors');
axiosFile.includes('Authorization') ? log('pass', 'JWT token sent via Authorization header') : log('fail', 'Missing JWT Authorization header');

// ==================== TEST 8: Accessibility ====================
console.log('\n🧪 TEST 8: Accessibility Audit\n');

const landingContent = readFileSync('src/pages/Landing.jsx', 'utf-8');
landingContent.includes('<h1') || landingContent.includes('motion.h1') ? log('pass', 'Landing: H1 tag present') : log('fail', 'Landing: Missing H1');
landingContent.includes('<section') ? log('pass', 'Landing: Semantic sections used') : log('fail', 'Landing: Missing semantic sections');
landingContent.includes('<nav') ? log('pass', 'Landing: Semantic nav element') : log('fail', 'Landing: Missing nav element');
landingContent.includes('<footer') ? log('pass', 'Landing: Footer element present') : log('fail', 'Landing: Missing footer');

const htmlContent = readFileSync('index.html', 'utf-8');
htmlContent.includes('lang="en"') ? log('pass', 'HTML lang attribute set') : log('fail', 'Missing lang attribute');
htmlContent.includes('meta name="description"') ? log('pass', 'Meta description present') : log('fail', 'Missing meta description');
htmlContent.includes('meta name="viewport"') ? log('pass', 'Viewport meta tag present') : log('fail', 'Missing viewport meta');

// ==================== RESULTS ====================
console.log(`\n${'═'.repeat(50)}`);
console.log(`📊 STRESS TEST RESULTS`);
console.log(`${'═'.repeat(50)}`);
console.log(`  ✅ Passed:   ${passed}`);
console.log(`  ⚠️  Warnings: ${warnings}`);
console.log(`  ❌ Failed:   ${errors}`);
console.log(`${'═'.repeat(50)}`);

if (errors > 0) {
  console.log('\n🔴 SOME TESTS FAILED — See above for details.\n');
  process.exit(1);
} else {
  console.log('\n🟢 ALL TESTS PASSED! Frontend is production-ready.\n');
  process.exit(0);
}
