#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.join(__dirname, '..', 'src');

/**
 * Recursively get all JavaScript/JSX files in a directory
 */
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

/**
 * Check for duplicate filenames with different cases in the same directory
 */
function checkDuplicateFilenames() {
  console.log('🔍 Checking for duplicate filenames with different cases...\n');

  const directories = new Set();
  const files = getAllJsFiles(srcDir);

  // Get all unique directories
  files.forEach((file) => {
    directories.add(path.dirname(file));
  });

  let issuesFound = false;

  directories.forEach((dir) => {
    const filesInDir = fs
      .readdirSync(dir)
      .filter((file) => file.endsWith('.js') || file.endsWith('.jsx'));

    const lowercaseMap = new Map();

    filesInDir.forEach((file) => {
      const lowercase = file.toLowerCase();
      if (lowercaseMap.has(lowercase)) {
        console.log(`❌ Case sensitivity issue found in ${dir}:`);
        console.log(`   - ${lowercaseMap.get(lowercase)}`);
        console.log(`   - ${file}`);
        console.log('');
        issuesFound = true;
      } else {
        lowercaseMap.set(lowercase, file);
      }
    });
  });

  if (!issuesFound) {
    console.log('✅ No duplicate filename issues found\n');
  }

  return !issuesFound;
}

/**
 * Check import statements for case sensitivity issues
 */
function checkImportStatements() {
  console.log('🔍 Checking import statements for case sensitivity issues...\n');

  const files = getAllJsFiles(srcDir);
  let issuesFound = false;

  files.forEach((file) => {
    const content = fs.readFileSync(file, 'utf8');
    const lines = content.split('\n');

    lines.forEach((line, lineNumber) => {
      // Skip commented-out lines
      if (line.trim().startsWith('//')) {
        return;
      }

      // Match import statements with relative paths
      const importMatch = line.match(/import.*from\s+['"](\.[^'"]*)['"]/);

      if (importMatch) {
        const importPath = importMatch[1];
        const fileDir = path.dirname(file);

        // Resolve the import path
        let resolvedPath;
        if (importPath.startsWith('./')) {
          resolvedPath = path.resolve(fileDir, importPath.substring(2));
        } else if (importPath.startsWith('../')) {
          resolvedPath = path.resolve(fileDir, importPath);
        } else {
          return; // Skip non-relative imports
        }

        // Check if the file exists with exact case
        const possibleExtensions = ['', '.js', '.jsx'];
        const possibleIndexFiles = ['/index.js', '/index.jsx'];

        let fileExists = false;

        // Check direct file matches
        for (const ext of possibleExtensions) {
          if (fs.existsSync(resolvedPath + ext)) {
            fileExists = true;
            break;
          }
        }

        // Check index file matches
        if (!fileExists) {
          for (const indexFile of possibleIndexFiles) {
            if (fs.existsSync(resolvedPath + indexFile)) {
              fileExists = true;
              break;
            }
          }
        }

        if (!fileExists) {
          // Check if file exists with different case
          const dir = path.dirname(resolvedPath);
          const filename = path.basename(resolvedPath);

          if (fs.existsSync(dir)) {
            const filesInDir = fs.readdirSync(dir);
            const matchingFile = filesInDir.find(
              (f) =>
                f.toLowerCase() === filename.toLowerCase() ||
                f.toLowerCase() === (filename + '.js').toLowerCase() ||
                f.toLowerCase() === (filename + '.jsx').toLowerCase()
            );

            if (matchingFile) {
              console.log(
                `❌ Case mismatch in ${path.relative(process.cwd(), file)}:${
                  lineNumber + 1
                }`
              );
              console.log(`   Import: ${importPath}`);
              console.log(`   Expected: ${matchingFile}`);
              console.log('');
              issuesFound = true;
            } else {
              console.log(
                `❌ File not found in ${path.relative(process.cwd(), file)}:${
                  lineNumber + 1
                }`
              );
              console.log(`   Import: ${importPath}`);
              console.log('');
              issuesFound = true;
            }
          }
        }
      }
    });
  });

  if (!issuesFound) {
    console.log('✅ No import case sensitivity issues found\n');
  }

  return !issuesFound;
}

/**
 * Main function
 */
function main() {
  console.log('🚀 Running case sensitivity checks...\n');

  const filenameCheck = checkDuplicateFilenames();
  const importCheck = checkImportStatements();

  if (filenameCheck && importCheck) {
    console.log('🎉 All case sensitivity checks passed!');
    process.exit(0);
  } else {
    console.log(
      '💥 Case sensitivity issues found. Please fix them before committing.'
    );
    process.exit(1);
  }
}

main();
