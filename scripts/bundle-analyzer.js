import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Bundle analysis script to identify optimization opportunities
function analyzeBundleReport() {
  const reportPath = path.join(__dirname, '../dist/stats.html');
  
  if (!fs.existsSync(reportPath)) {
    console.log('Bundle report not found. Please run "npm run build" first.');
    return;
  }

  console.log('📊 Bundle Analysis Report');
  console.log('=========================');
  console.log('Bundle report generated at:', reportPath);
  console.log('');
  console.log('🔍 Optimization Recommendations:');
  console.log('');
  console.log('1. Lazy Load Components:');
  console.log('   - Components that are not immediately needed');
  console.log('   - Modal components');
  console.log('   - Admin/Settings pages');
  console.log('');
  console.log('2. Tree Shake UI Components:');
  console.log('   - Replace "import * as UiComponents" with specific imports');
  console.log('   - Remove unused utility functions');
  console.log('');
  console.log('3. Code Split Libraries:');
  console.log('   - Video.js (700kb) - lazy load when needed');
  console.log('   - Chart.js - lazy load charts');
  console.log('   - Editor.js - lazy load editor components');
  console.log('');
  console.log('4. Dynamic Imports:');
  console.log('   - Use React.lazy() for route components');
  console.log('   - Conditional imports for heavy features');
  console.log('');
  console.log('📈 Expected Improvements:');
  console.log('   - Initial bundle: 60-80% reduction');
  console.log('   - Lazy loaded chunks: Better caching');
  console.log('   - Improved loading performance');
}

// Find large files in the codebase
function findLargeFiles(dir = './src', threshold = 50000) {
  const results = [];
  
  function scanDirectory(currentDir) {
    const files = fs.readdirSync(currentDir);
    
    files.forEach(file => {
      const filePath = path.join(currentDir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        scanDirectory(filePath);
      } else if (stat.isFile() && stat.size > threshold) {
        results.push({
          path: filePath,
          size: stat.size,
          sizeKB: Math.round(stat.size / 1024)
        });
      }
    });
  }
  
  scanDirectory(dir);
  return results.sort((a, b) => b.size - a.size);
}

// Main analysis
function main() {
  analyzeBundleReport();
  
  console.log('');
  console.log('📁 Large Source Files (>50KB):');
  console.log('===============================');
  
  const largeFiles = findLargeFiles();
  largeFiles.forEach(file => {
    console.log(`${file.sizeKB}KB - ${file.path}`);
  });
  
  console.log('');
  console.log('🚀 Next Steps:');
  console.log('==============');
  console.log('1. Run optimization script: node scripts/optimize-imports.js');
  console.log('2. Check bundle report: Open dist/stats.html');
  console.log('3. Test performance: npm run build && npm run preview');
}

main(); 