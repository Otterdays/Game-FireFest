#!/usr/bin/env node

/**
 * Fire-Fest Project Cleanup Script
 * Ensures project is ready for git with proper file handling
 */

import { execSync } from 'child_process';
import { existsSync, unlinkSync, rmdirSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

console.log('🧹 Fire-Fest Project Cleanup Starting...\n');

// Files and directories to clean
const cleanupItems = [
  'node_modules/.vite',
  'dist',
  '.vite',
  '.turbo',
  'coverage',
  '*.log',
  '*.tmp',
  '*.temp'
];

// Clean up files and directories
cleanupItems.forEach(item => {
  try {
    if (item.includes('*')) {
      // Handle glob patterns
      const pattern = item.replace('*', '');
      const files = readdirSync('.').filter(file => file.endsWith(pattern));
      files.forEach(file => {
        if (existsSync(file)) {
          const stat = statSync(file);
          if (stat.isFile()) {
            unlinkSync(file);
            console.log(`✅ Removed file: ${file}`);
          }
        }
      });
    } else {
      // Handle specific paths
      if (existsSync(item)) {
        const stat = statSync(item);
        if (stat.isDirectory()) {
          rmdirSync(item, { recursive: true });
          console.log(`✅ Removed directory: ${item}`);
        } else {
          unlinkSync(item);
          console.log(`✅ Removed file: ${item}`);
        }
      }
    }
  } catch (error) {
    console.log(`⚠️  Could not clean ${item}: ${error.message}`);
  }
});

// Check git status
try {
  console.log('\n📊 Git Status Check:');
  const status = execSync('git status --porcelain', { encoding: 'utf8' });
  if (status.trim()) {
    console.log('📝 Files ready to be committed:');
    console.log(status);
  } else {
    console.log('✅ Working directory is clean');
  }
} catch (error) {
  console.log('⚠️  Git not initialized or not available');
}

// Check for sensitive files
console.log('\n🔒 Security Check:');
const sensitiveFiles = [
  '.env',
  '.env.local',
  '.env.production',
  'config.json',
  'secrets.json',
  'api-keys.json'
];

let foundSensitive = false;
sensitiveFiles.forEach(file => {
  if (existsSync(file)) {
    console.log(`🚨 WARNING: Sensitive file found: ${file}`);
    foundSensitive = true;
  }
});

if (!foundSensitive) {
  console.log('✅ No sensitive files detected');
}

// License compliance check
console.log('\n⚖️  License Compliance Check:');
if (existsSync('LICENSE')) {
  console.log('✅ LICENSE file present');
} else {
  console.log('🚨 WARNING: LICENSE file missing');
}

if (existsSync('CONTRIBUTING.md')) {
  console.log('✅ CONTRIBUTING.md file present');
} else {
  console.log('🚨 WARNING: CONTRIBUTING.md file missing');
}

console.log('\n🎉 Cleanup Complete!');
console.log('\n📋 Next Steps:');
console.log('1. Review the LICENSE file');
console.log('2. Run: npm run git:init');
console.log('3. Run: npm run git:tag');
console.log('4. Push to remote repository (if applicable)');
console.log('\n⚠️  Remember: This project uses a proprietary license!');
