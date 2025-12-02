#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, '..', 'src');

/**
 * Get all actual directory names in components folder
 */
function getActualDirectories() {
  const componentsDir = path.join(srcDir, 'components');
  const directories = new Map();

  function scanDirectory(dir, relativePath = '') {
    if (!fs.existsSync(dir)) return;

    const items = fs.readdirSync(dir);
    items.forEach((item) => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        const currentPath = relativePath ? `${relativePath}/${item}` : item;
        directories.set(item.toLowerCase(), {
          actual: item,
          path: currentPath,
        });

        // Recursively scan subdirectories
        scanDirectory(fullPath, currentPath);
      }
    });
  }

  scanDirectory(componentsDir);
  return directories;
}

/**
 * Fix all case sensitivity issues in import statements
 */
function fixAllCaseImports(dryRun = true) {
  if (dryRun) {
    console.log('🔍 DRY RUN: Checking for ALL case sensitivity issues...\n');
  } else {
    console.log('🔧 Fixing ALL case sensitivity issues...\n');
  }

  const actualDirectories = getActualDirectories();
  let filesFixed = 0;
  let totalReplacements = 0;

  // Find all JavaScript/JSX files
  function getAllJsFiles(dir) {
    const files = [];

    function traverse(currentDir) {
      const items = fs.readdirSync(currentDir);

      for (const item of items) {
        const fullPath = path.join(currentDir, item);
        const stat = fs.statSync(fullPath);

        if (stat.isDirectory()) {
          traverse(fullPath);
        } else if (item.endsWith('.js') || item.endsWith('.jsx')) {
          files.push(fullPath);
        }
      }
    }

    traverse(dir);
    return files;
  }

  const files = getAllJsFiles(srcDir);

  files.forEach((file) => {
    const content = fs.readFileSync(file, 'utf8');
    let updatedContent = content;
    let fileChanged = false;

    // Find all import statements with components paths
    const importRegex = /from\s+['"]([^'"]*\/components\/[^'"]*)['"]/g;
    let match;

    while ((match = importRegex.exec(content)) !== null) {
      const importPath = match[1];
      const fullMatch = match[0];

      // Extract the components part
      const componentsIndex = importPath.indexOf('/components/');
      if (componentsIndex === -1) continue;

      const afterComponents = importPath.substring(
        componentsIndex + '/components/'.length
      );
      const pathParts = afterComponents.split('/');

      // Check each directory part for case mismatches
      let correctedPath = importPath.substring(
        0,
        componentsIndex + '/components/'.length
      );
      let needsCorrection = false;

      for (let i = 0; i < pathParts.length; i++) {
        const part = pathParts[i];
        if (part === '') continue;

        // Check if this is a directory (not a file)
        if (i < pathParts.length - 1 || !part.includes('.')) {
          const lowerPart = part.toLowerCase();
          if (actualDirectories.has(lowerPart)) {
            const actualName = actualDirectories.get(lowerPart).actual;
            if (actualName !== part) {
              needsCorrection = true;
              correctedPath += actualName;
            } else {
              correctedPath += part;
            }
          } else {
            correctedPath += part;
          }
        } else {
          correctedPath += part;
        }

        if (i < pathParts.length - 1) {
          correctedPath += '/';
        }
      }

      if (needsCorrection) {
        const correctedImport = fullMatch.replace(importPath, correctedPath);
        updatedContent = updatedContent.replace(fullMatch, correctedImport);
        fileChanged = true;

        if (dryRun) {
          console.log(`📋 Would fix: ${path.relative(process.cwd(), file)}`);
          console.log(`   From: ${fullMatch}`);
          console.log(`   To:   ${correctedImport}\n`);
        }
      }
    }

    if (fileChanged) {
      if (!dryRun) {
        fs.writeFileSync(file, updatedContent, 'utf8');
      }

      const relativePath = path.relative(process.cwd(), file);
      const replacements = (content.match(/\/components\/[A-Z]/g) || []).length;

      if (!dryRun) {
        console.log(`✅ Fixed ${relativePath} (${replacements} replacements)`);
      }
      filesFixed++;
      totalReplacements += replacements;
    }
  });

  if (dryRun) {
    console.log(
      `\n📊 DRY RUN SUMMARY: Would fix ${filesFixed} files with ${totalReplacements} total replacements!`
    );
    if (filesFixed === 0) {
      console.log('✅ No case sensitivity issues found!');
    } else {
      console.log(
        '\n🚀 To apply these changes, run: node scripts/fix-all-case-imports.js --apply'
      );
    }
  } else {
    console.log(
      `\n🎉 Fixed ${filesFixed} files with ${totalReplacements} total replacements!`
    );
    if (filesFixed === 0) {
      console.log('✅ No case sensitivity issues found!');
    }
  }

  // Show actual directory structure for reference
  if (dryRun && actualDirectories.size > 0) {
    console.log('\n📁 Actual directory structure in components:');
    Array.from(actualDirectories.entries())
      .sort()
      .forEach(([, info]) => {
        console.log(`   ${info.actual}`);
      });
  }
}

// Check command line arguments
const shouldApply = process.argv.includes('--apply');
fixAllCaseImports(!shouldApply);
