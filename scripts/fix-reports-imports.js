#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, '..', 'src');

/**
 * Fix Reports vs reports case sensitivity issues in import statements
 */
function fixReportsImports(dryRun = true) {
  if (dryRun) {
    console.log(
      '🔍 DRY RUN: Checking what would be fixed (no changes made)...\n'
    );
  } else {
    console.log('🔧 Fixing Reports vs reports case sensitivity issues...\n');
  }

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

    // Replace all instances of /Reports/ with /reports/ in import statements
    const updatedContent = content.replace(
      /from\s+['"]([^'"]*\/components\/)Reports(\/[^'"]*)['"]/g,
      "from '$1reports$2'"
    );

    if (content !== updatedContent) {
      if (!dryRun) {
        fs.writeFileSync(file, updatedContent, 'utf8');
      }

      const relativePath = path.relative(process.cwd(), file);
      const replacements = (content.match(/\/components\/Reports\//g) || [])
        .length;

      if (dryRun) {
        console.log(
          `📋 Would fix ${relativePath} (${replacements} replacements)`
        );
        // Show the actual changes that would be made
        const lines = content.split('\n');
        lines.forEach((line, index) => {
          if (line.includes('/components/Reports/')) {
            const newLine = line.replace(
              /\/components\/Reports\//g,
              '/components/reports/'
            );
            console.log(`   Line ${index + 1}: ${line.trim()}`);
            console.log(`   Would become: ${newLine.trim()}\n`);
          }
        });
      } else {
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
      console.log('✅ No Reports case sensitivity issues found!');
    } else {
      console.log(
        '\n🚀 To apply these changes, run: node scripts/fix-reports-imports.js --apply'
      );
    }
  } else {
    console.log(
      `\n🎉 Fixed ${filesFixed} files with ${totalReplacements} total replacements!`
    );
    if (filesFixed === 0) {
      console.log('✅ No Reports case sensitivity issues found!');
    }
  }
}

// Check command line arguments
const shouldApply = process.argv.includes('--apply');
fixReportsImports(!shouldApply);
