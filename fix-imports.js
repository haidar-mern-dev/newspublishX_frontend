import fs from 'fs';
import path from 'path';

// Define the mapping of old paths to new paths
const pathMappings = {
  // Pages (kebab-case to PascalCase)
  'pages/ads/': 'pages/Ads/',
  'pages/events/': 'pages/Events/',
  'pages/templates/': 'pages/Templates/',
  'pages/reports/': 'pages/Reports/',
  'pages/stories/': 'pages/Stories/',
  'pages/news/': 'pages/News/',
  'pages/media/': 'pages/Media/',
  'pages/pages/': 'pages/Pages/',
  'pages/images/': 'pages/Images/',
  'pages/articles/': 'pages/Articles/',
  'pages/dashboard/': 'pages/Dashboard/',
  'pages/auth/': 'pages/Auth/',
  'pages/user/': 'pages/User/',
  'pages/menu/': 'pages/Menu/',
  'pages/libraries/': 'pages/Libraries/',
  'pages/integration/': 'pages/Integration/',
  'pages/extractor/': 'pages/Extractor/',
  'pages/social/': 'pages/Social/',
  'pages/selection/': 'pages/Selection/',
  'pages/roles/': 'pages/Roles/',
  
  // Components (kebab-case to camelCase)
  'components/story-detail/': 'components/storyDetail/',
  'components/template-right-panel/': 'components/templateRightPanel/',
  'components/templates-filter/': 'components/templatesFilter/',
  'components/stories-list/': 'components/storiesList/',
  'components/shared-timeline/': 'components/sharedTimeline/',
  'components/paperless-page-management/': 'components/paperlessPageManagement/',
  'components/page-tracker/': 'components/pageTracker/',
  'components/pages-list/': 'components/pagesList/',
  'components/page-management/': 'components/pageManagement/',
  'components/notification-and-logs/': 'components/notificationAndLogs/',
  'components/page-editions-list/': 'components/pageEditionsList/',
  'components/media-list/': 'components/mediaList/',
  'components/menus-list/': 'components/menusList/',
  'components/news-list/': 'components/newsList/',
  'components/edit-author/': 'components/editAuthor/',
  'components/digital-builder/': 'components/digitalBuilder/',
  'components/dynamic-form/': 'components/dynamicForm/',
  'components/article-social/': 'components/articleSocial/',
  'components/articles-list/': 'components/articlesList/',
  'components/ads-list/': 'components/adsList/',
  'components/admin-page-management/': 'components/adminPageManagement/',
};

function fixImportsInFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    
    // Check each mapping
    for (const [oldPath, newPath] of Object.entries(pathMappings)) {
      const regex = new RegExp(oldPath.replace(/\//g, '\\/'), 'g');
      if (content.includes(oldPath)) {
        content = content.replace(regex, newPath);
        modified = true;
        console.log(`Fixed: ${oldPath} -> ${newPath} in ${filePath}`);
      }
      
      // Also check for relative paths with ../
      const relativeOldPath = '../' + oldPath.split('/')[1] + '/';
      const relativeNewPath = '../' + newPath.split('/')[1] + '/';
      const relativeRegex = new RegExp(relativeOldPath.replace(/\//g, '\\/'), 'g');
      if (content.includes(relativeOldPath)) {
        content = content.replace(relativeRegex, relativeNewPath);
        modified = true;
        console.log(`Fixed relative: ${relativeOldPath} -> ${relativeNewPath} in ${filePath}`);
      }
    }
    
    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

function scanDirectory(dir, extensions = ['.js', '.jsx', '.ts', '.tsx']) {
  const files = [];
  
  function scan(currentDir) {
    const items = fs.readdirSync(currentDir);
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        // Skip node_modules and dist directories
        if (!['node_modules', 'dist', '.git'].includes(item)) {
          scan(fullPath);
        }
      } else if (stat.isFile()) {
        const ext = path.extname(item);
        if (extensions.includes(ext)) {
          files.push(fullPath);
        }
      }
    }
  }
  
  scan(dir);
  return files;
}

function main() {
  console.log('🔍 Scanning for import path issues...');
  
  const files = scanDirectory('./src');
  let totalFixed = 0;
  
  console.log(`📁 Found ${files.length} files to check`);
  
  for (const file of files) {
    if (fixImportsInFile(file)) {
      totalFixed++;
    }
  }
  
  console.log(`✅ Fixed imports in ${totalFixed} files`);
  
  if (totalFixed > 0) {
    console.log('🎉 Import paths have been automatically updated!');
    console.log('💡 Run "npm run build" to verify everything works correctly.');
  } else {
    console.log('✨ No import path issues found!');
  }
}

main(); 