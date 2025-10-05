#!/usr/bin/env node

/**
 * Development Sync Script
 * Automatically syncs WHMCS template files to dev environment
 */

const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');

console.log('🔄 Starting development sync...');

// Files to sync
const syncFiles = [
    {
        source: 'templates/custom-whmcs-theme/css/style.css',
        dest: 'dev/css/style.css'
    },
    {
        source: 'templates/custom-whmcs-theme/js/custom.js',
        dest: 'dev/js/custom.js'
    },
    {
        source: 'templates/custom-whmcs-theme/login.tpl',
        dest: 'dev/login.tpl'
    },
    {
        source: 'templates/custom-whmcs-theme/register.tpl',
        dest: 'dev/register.tpl'
    },
    {
        source: 'templates/custom-whmcs-theme/homepage.tpl',
        dest: 'dev/homepage.tpl'
    }
];

// Sync function
function syncFile(source, dest) {
    try {
        if (fs.existsSync(source)) {
            fs.copyFileSync(source, dest);
            console.log(`✅ Synced: ${source} → ${dest}`);
        } else {
            console.log(`⚠️  Source not found: ${source}`);
        }
    } catch (error) {
        console.error(`❌ Error syncing ${source}:`, error.message);
    }
}

// Initial sync
console.log('📁 Initial sync...');
syncFiles.forEach(({ source, dest }) => {
    syncFile(source, dest);
});

// Watch for changes
console.log('👀 Watching for changes...');
const watcher = chokidar.watch('templates/custom-whmcs-theme/**/*', {
    ignored: /(^|[\/\\])\../, // ignore dotfiles
    persistent: true
});

watcher.on('change', (filePath) => {
    console.log(`🔄 File changed: ${filePath}`);
    
    // Find matching sync file
    const syncFile = syncFiles.find(({ source }) => 
        path.resolve(source) === path.resolve(filePath)
    );
    
    if (syncFile) {
        syncFile(syncFile.source, syncFile.dest);
    }
});

watcher.on('error', error => console.error('❌ Watcher error:', error));

console.log('🚀 Development sync is running!');
console.log('Edit files in templates/custom-whmcs-theme/ and they will auto-sync to dev/');
console.log('Press Ctrl+C to stop...');
