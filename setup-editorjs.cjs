#!/usr/bin/env node

/**
 * EditorJS Setup Script for NewsPublishX
 * 
 * This script sets up the EditorJS integration by:
 * 1. Checking for and adding a git submodule if needed
 * 2. Building the editor from source if necessary
 * 3. Copying the built files to the correct location
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Configuration
const EDITOR_REPO_URL = 'https://github.com/layoutintl/layout_editorjs.git';
const SUBMODULE_DIR = 'editorjs-temp';
const TARGET_DIR = path.join(process.cwd(), 'src', 'components', 'editor');

// Display welcome message
console.log('🚀 Setting up EditorJS submodule for local development...');

/**
 * Ensures we're running from the project root
 */
function checkProjectRoot() {
  if (!fs.existsSync(path.join(process.cwd(), 'package.json'))) {
    console.error('❌ Please run this script from the project root directory!');
    process.exit(1);
  }
}

/**
 * Ensures git is installed and available
 */
function checkGitAvailability() {
  try {
    execSync('git --version', { stdio: 'ignore' });
  } catch (err) {
    console.error('❌ Git is not installed or not in PATH. Please install Git first.');
    process.exit(1);
  }
}

/**
 * Creates the target directory if it doesn't exist
 */
function createTargetDirectory() {
  if (!fs.existsSync(TARGET_DIR)) {
    console.log('📁 Creating editor directory...');
    fs.mkdirSync(TARGET_DIR, { recursive: true });
  }
}

/**
 * Alternative approach: Clone the repository directly instead of using submodules
 */
function cloneRepository() {
  console.log(`🔄 Cloning EditorJS repository from ${EDITOR_REPO_URL}...`);
  
  // Remove existing directory if it exists
  if (fs.existsSync(SUBMODULE_DIR)) {
    console.log('🗑️ Removing existing directory...');
    try {
      // On Windows, we need to make files writable before removing
      execSync(`attrib -R ${SUBMODULE_DIR}\\* /S`, { stdio: 'ignore' });
      execSync(`rmdir /S /Q ${SUBMODULE_DIR}`, { stdio: 'ignore' });
    } catch (e) {
      // Try with Node.js fs
      try {
        fs.rmdirSync(SUBMODULE_DIR, { recursive: true, force: true });
      } catch (err) {
        console.error(`❌ Could not remove directory: ${err.message}`);
        console.error('   Please delete it manually and try again.');
        process.exit(1);
      }
    }
  }
  
  // Clone the repository
  try {
    execSync(`git clone ${EDITOR_REPO_URL} ${SUBMODULE_DIR}`, { stdio: 'inherit' });
    console.log('✅ Repository cloned successfully!');
    return true;
  } catch (err) {
    console.error('❌ Failed to clone repository.');
    console.error(`   Error details: ${err.message}`);
    process.exit(1);
  }
}

/**
 * Builds the EditorJS code from source
 */
function buildEditor() {
  console.log('🔨 Building EditorJS from source...');
  
  // Double-check that the directory exists before continuing
  if (!fs.existsSync(SUBMODULE_DIR)) {
    console.error(`❌ EditorJS directory '${SUBMODULE_DIR}' not found.`);
    console.error('   Attempting to clone the repository...');
    cloneRepository();
  }
  
  // Navigate to the directory
  const originalDir = process.cwd();
  
  try {
    process.chdir(SUBMODULE_DIR);
    
    // Install dependencies and build
    execSync('npm install', { stdio: 'inherit' });
    execSync('npm run build', { stdio: 'inherit' });
    
    // Go back to the project root
    process.chdir(originalDir);
  } catch (err) {
    console.error('❌ Failed to build EditorJS.');
    console.error(`   Error details: ${err.message}`);
    
    // Make sure we return to the original directory even if there's an error
    try { 
      process.chdir(originalDir); 
    } catch (e) { 
      // Ignore errors when trying to change back
    }
    
    process.exit(1);
  }
}

/**
 * Copies the built EditorJS files to the target directory
 */
function copyEditorFiles() {
  console.log('📦 Copying EditorJS files to the components directory...');

  // Make sure the source directory exists
  if (!fs.existsSync(SUBMODULE_DIR)) {
    console.log('⚠️ EditorJS directory not found, cloning repository...');
    cloneRepository();
  }

  // Now check for the dist directory
  const distDir = path.join(SUBMODULE_DIR, 'dist');

  if (!fs.existsSync(distDir)) {
    console.log('⚠️ Distribution files not found, building from source...');
    buildEditor();

    // Check again after building
    if (!fs.existsSync(distDir)) {
      console.error('❌ Failed to build EditorJS. Please check the repository structure.');
      process.exit(1);
    }
  }

  // Define source paths after ensuring directories exist
  const umdSource = path.join(distDir, 'editorjs.umd.js');
  const mjsSource = path.join(distDir, 'editorjs.mjs');

  // Check if source files exist
  if (!fs.existsSync(umdSource) || !fs.existsSync(mjsSource)) {
    console.error('❌ Required source files not found. Files should be:');
    console.error(`   - ${umdSource}`);
    console.error(`   - ${mjsSource}`);
    process.exit(1);
  }

  try {
    // Copy core files
    fs.copyFileSync(umdSource, path.join(TARGET_DIR, 'editorjs.umd.js'));
    fs.copyFileSync(mjsSource, path.join(TARGET_DIR, 'editorjs.mjs'));
    console.log('✅ Core files copied successfully!');

    // Copy plugins directories if they exist
    const toolsDir = path.join(SUBMODULE_DIR, 'example', 'tools');

    if (fs.existsSync(toolsDir)) {
      console.log('📦 Copying plugin files...');

      const fsExtra = require('fs-extra');
      const pluginDirs = fs.readdirSync(toolsDir);

      // Categorize plugins
      const inlineTools = ['inline-code', 'marker', 'underline', 'ai'];

      let copiedCount = 0;
      pluginDirs.forEach(pluginName => {
        const pluginPath = path.join(toolsDir, pluginName);
        const pluginDistPath = path.join(pluginPath, 'dist');

        if (fs.existsSync(pluginDistPath)) {
          const targetCategory = inlineTools.includes(pluginName) ? 'inline-tools' : 'tools';
          const targetPath = path.join(TARGET_DIR, targetCategory, pluginName);

          fsExtra.copySync(pluginDistPath, targetPath);
          copiedCount++;
        }
      });

      console.log(`✅ Copied ${copiedCount} plugins successfully!`);
    }

  } catch (err) {
    console.error(`❌ Failed to copy files: ${err.message}`);
    process.exit(1);
  }
}

/**
 * Main function to run the script
 */
function main() {
  try {
    checkProjectRoot();
    checkGitAvailability();
    createTargetDirectory();
    
    // Skip submodule approach and use direct clone
    cloneRepository();
    
    // Copy built files
    copyEditorFiles();
    
    console.log('🎉 EditorJS setup completed successfully!');
  } catch (error) {
    console.error('❌ An unexpected error occurred:', error.message);
    process.exit(1);
  }
}

// Execute the main function
main();