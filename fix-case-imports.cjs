const fs = require('fs');
const path = require('path');

// Function to get all files recursively
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach(file => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else if (file.endsWith('.jsx') || file.endsWith('.js') || file.endsWith('.ts') || file.endsWith('.tsx')) {
      arrayOfFiles.push(fullPath);
    }
  });

  return arrayOfFiles;
}

// Function to get actual directory structure with correct casing
function getDirectoryStructure(dirPath, structure = {}) {
  try {
    const items = fs.readdirSync(dirPath);
    
    items.forEach(item => {
      const fullPath = path.join(dirPath, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        structure[item.toLowerCase()] = {
          actualName: item,
          path: fullPath,
          children: {}
        };
        getDirectoryStructure(fullPath, structure[item.toLowerCase()].children);
      } else if (item.endsWith('.jsx') || item.endsWith('.js') || item.endsWith('.ts') || item.endsWith('.tsx')) {
        const nameWithoutExt = item.replace(/\.(jsx?|tsx?)$/, '');
        structure[nameWithoutExt.toLowerCase()] = {
          actualName: nameWithoutExt,
          fullName: item,
          path: fullPath
        };
      }
    });
  } catch (error) {
    console.log(`Error reading directory ${dirPath}:`, error.message);
  }
  
  return structure;
}

// Function to resolve correct import path
function resolveCorrectPath(importPath, fromFile, srcStructure) {
  // Handle relative imports
  if (importPath.startsWith('./') || importPath.startsWith('../')) {
    const fromDir = path.dirname(fromFile);
    const resolvedPath = path.resolve(fromDir, importPath);
    const relativePath = path.relative(path.join(process.cwd(), 'src'), resolvedPath);
    
    // Split path into segments
    const segments = relativePath.split(path.sep);
    let currentStructure = srcStructure;
    let correctedSegments = [];
    
    for (const segment of segments) {
      const lowerSegment = segment.toLowerCase();
      if (currentStructure[lowerSegment]) {
        correctedSegments.push(currentStructure[lowerSegment].actualName);
        currentStructure = currentStructure[lowerSegment].children || {};
      } else {
        correctedSegments.push(segment);
      }
    }
    
    // Reconstruct the relative path
    const correctedPath = correctedSegments.join('/');
    const relativeParts = importPath.split('/');
    const upLevels = relativeParts.filter(part => part === '..').length;
    const prefix = '../'.repeat(upLevels);
    const remainingParts = relativeParts.slice(upLevels);
    
    if (remainingParts.length > 0 && !remainingParts[0].startsWith('.')) {
      return prefix + correctedPath;
    }
  }
  
  return importPath;
}

// Main function to fix imports
function fixImports() {
  console.log('🔍 Scanning project structure...');
  
  // Get the structure of src directory
  const srcPath = path.join(process.cwd(), 'src');
  const srcStructure = getDirectoryStructure(srcPath);
  
  console.log('📁 Found directory structure');
  
  // Get all source files
  const allFiles = getAllFiles(srcPath);
  console.log(`📄 Found ${allFiles.length} files to process`);
  
  let totalChanges = 0;
  
  allFiles.forEach(filePath => {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      let newContent = content;
      let fileChanges = 0;
      
      // Match import statements
      const importRegex = /import\s+(?:(?:\{[^}]*\}|\*\s+as\s+\w+|\w+)(?:\s*,\s*(?:\{[^}]*\}|\*\s+as\s+\w+|\w+))*\s+from\s+)?['"`]([^'"`]+)['"`]/g;
      
      let match;
      while ((match = importRegex.exec(content)) !== null) {
        const originalImport = match[1];
        
        // Skip node_modules and absolute imports
        if (!originalImport.startsWith('.') && !originalImport.startsWith('/')) {
          continue;
        }
        
        const correctedImport = resolveCorrectPath(originalImport, filePath, srcStructure);
        
        if (correctedImport !== originalImport) {
          newContent = newContent.replace(match[0], match[0].replace(originalImport, correctedImport));
          fileChanges++;
          console.log(`  ✅ ${path.relative(process.cwd(), filePath)}: ${originalImport} → ${correctedImport}`);
        }
      }
      
      // Also check for dynamic imports
      const dynamicImportRegex = /import\s*\(\s*['"`]([^'"`]+)['"`]\s*\)/g;
      while ((match = dynamicImportRegex.exec(content)) !== null) {
        const originalImport = match[1];
        
        if (!originalImport.startsWith('.') && !originalImport.startsWith('/')) {
          continue;
        }
        
        const correctedImport = resolveCorrectPath(originalImport, filePath, srcStructure);
        
        if (correctedImport !== originalImport) {
          newContent = newContent.replace(match[0], match[0].replace(originalImport, correctedImport));
          fileChanges++;
          console.log(`  ✅ ${path.relative(process.cwd(), filePath)}: ${originalImport} → ${correctedImport}`);
        }
      }
      
      if (fileChanges > 0) {
        fs.writeFileSync(filePath, newContent);
        totalChanges += fileChanges;
      }
      
    } catch (error) {
      console.error(`❌ Error processing ${filePath}:`, error.message);
    }
  });
  
  console.log(`\n🎉 Fixed ${totalChanges} import paths across ${allFiles.length} files`);
  
  // Comprehensive specific case fixes for known issues
  console.log('\n🔧 Applying comprehensive specific fixes...');
  
  const specificFixes = [
    // Dashboard case fix
    {
      pattern: /from\s+['"`]\.\.\/pages\/dashboard['"`]/g,
      replacement: 'from "../pages/Dashboard"',
      description: 'Dashboard case fix'
    },
    // Reports case fix
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/components\/reports\/ReportsItem['"`]/g,
      replacement: 'from "../../components/Reports/ReportsItem"',
      description: 'Reports case fix'
    },
    // Store actions fix
    {
      pattern: /from\s+['"`]\.\.\/store\/actions\/filtersActions['"`]/g,
      replacement: 'from "../actions/filtersActions"',
      description: 'Store actions path fix'
    },
    // Auth layout fixes for pages
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/common\/AuthLayout['"`]/g,
      replacement: 'from "../../components/common/AuthLayout"',
      description: 'Auth layout path fix'
    },
    // UI component fixes for pages
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/ui['"`]/g,
      replacement: 'from "../../components/ui"',
      description: 'UI components path fix for pages'
    },
    // Common component fixes for pages
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/common\/([^'"`]+)['"`]/g,
      replacement: 'from "../../components/common/$1"',
      description: 'Common components path fix for pages'
    },
    // Form component fixes for pages
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/form\/([^'"`]+)['"`]/g,
      replacement: 'from "../../components/form/$1"',
      description: 'Form components path fix for pages'
    },
    // Popups component fixes for pages
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/popups\/([^'"`]+)['"`]/g,
      replacement: 'from "../../components/popups/$1"',
      description: 'Popups components path fix for pages'
    },
    // Component list fixes for pages
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/storiesList\/([^'"`]+)['"`]/g,
      replacement: 'from "../../components/storiesList/$1"',
      description: 'StoriesList components path fix'
    },
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/mediaList\/([^'"`]+)['"`]/g,
      replacement: 'from "../../components/mediaList/$1"',
      description: 'MediaList components path fix'
    },
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/adsList\/([^'"`]+)['"`]/g,
      replacement: 'from "../../components/adsList/$1"',
      description: 'AdsList components path fix'
    },
    {
      pattern: /from\s+['"`]\.\.\/\.\.\/newsList\/([^'"`]+)['"`]/g,
      replacement: 'from "../../components/newsList/$1"',
      description: 'NewsList components path fix'
    },
    // UI component internal fixes
    {
      pattern: /from\s+['"`]\.\/CustomButton['"`]/g,
      replacement: 'from "../CustomButton"',
      description: 'UI CustomButton internal fix'
    },
    {
      pattern: /from\s+['"`]\.\/CustomTooltip['"`]/g,
      replacement: 'from "../CustomTooltip"',
      description: 'UI CustomTooltip internal fix'
    },
    {
      pattern: /from\s+['"`]\.\/CustomLabel['"`]/g,
      replacement: 'from "../CustomLabel"',
      description: 'UI CustomLabel internal fix'
    },
    {
      pattern: /from\s+['"`]\.\/CustomCheckbox['"`]/g,
      replacement: 'from "../CustomCheckbox"',
      description: 'UI CustomCheckbox internal fix'
    },
    {
      pattern: /from\s+['"`]\.\/CustomIconButton['"`]/g,
      replacement: 'from "../CustomIconButton"',
      description: 'UI CustomIconButton internal fix'
    },
    {
      pattern: /from\s+['"`]\.\/CustomDatePicker['"`]/g,
      replacement: 'from "../CustomDatePicker"',
      description: 'UI CustomDatePicker internal fix'
    },
    {
      pattern: /from\s+['"`]\.\/index['"`]/g,
      replacement: 'from "../index"',
      description: 'UI index internal fix'
    },
    // Component internal fixes for components directory
    {
      pattern: /from\s+['"`]\.\.\/components\/ui['"`]/g,
      replacement: 'from "../ui"',
      description: 'UI components internal fix'
    },
    {
      pattern: /from\s+['"`]\.\.\/components\/common['"`]/g,
      replacement: 'from "../common"',
      description: 'Common components internal fix'
    },
    {
      pattern: /from\s+['"`]\.\.\/components\/form['"`]/g,
      replacement: 'from "../form"',
      description: 'Form components internal fix'
    },
    {
      pattern: /from\s+['"`]\.\.\/components\/popups['"`]/g,
      replacement: 'from "../popups"',
      description: 'Popups components internal fix'
    },
    // Profile component fix
    {
      pattern: /from\s+['"`]\.\.\/components\/profile['"`]/g,
      replacement: 'from "../profile"',
      description: 'Profile component fix'
    },
    // Pages directory fixes
    {
      pattern: /from\s+['"`]\.\.\/pages\/([^'"`]+)['"`]/g,
      replacement: 'from "../$1"',
      description: 'Pages directory fix'
    },
    // SCSS import fixes
    {
      pattern: /import\s+['"`]\.\.\/pages\/PaperlessManagement\/paperlessManagement\.scss['"`]/g,
      replacement: 'import "../paperlessManagement.scss"',
      description: 'PaperlessManagement SCSS fix'
    },
    // Syntax error fixes
    {
      pattern: /\.\.\/CustomIconButton>/g,
      replacement: '</CustomIconButton>',
      description: 'CustomIconButton syntax fix'
    },
    {
      pattern: /\.\.\/CustomButton>/g,
      replacement: '</CustomButton>',
      description: 'CustomButton syntax fix'
    }
  ];
  
  // Apply pattern-based fixes to all files
  allFiles.forEach(filePath => {
    try {
      let content = fs.readFileSync(filePath, 'utf8');
      let fileChanges = 0;
      
      specificFixes.forEach(fix => {
        const matches = content.match(fix.pattern);
        if (matches) {
          content = content.replace(fix.pattern, fix.replacement);
          fileChanges += matches.length;
          console.log(`  ✅ ${path.relative(process.cwd(), filePath)}: ${fix.description} (${matches.length} fixes)`);
        }
      });
      
      if (fileChanges > 0) {
        fs.writeFileSync(filePath, content);
        totalChanges += fileChanges;
      }
      
    } catch (error) {
      console.error(`❌ Error applying fixes to ${filePath}:`, error.message);
    }
  });
  
  console.log(`\n✨ Total changes made: ${totalChanges}`);
  return totalChanges;
}

// Run the script
if (require.main === module) {
  fixImports();
}

module.exports = { fixImports }; 