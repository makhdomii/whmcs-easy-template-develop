#!/usr/bin/env node

/**
 * Remove Bootstrap Classes Script
 * Automatically removes Bootstrap classes from all template files
 */

const fs = require('fs');
const path = require('path');

console.log('🔄 Removing Bootstrap classes from templates...');

// Bootstrap to custom class mappings
const classMappings = {
    // Grid system
    'row': 'flex flex-wrap',
    'col-md-6': 'w-1/2',
    'col-md-4': 'w-1/3', 
    'col-md-3': 'w-1/4',
    'col-lg-4': 'w-1/3',
    'col-lg-6': 'w-1/2',
    'col-lg-12': 'w-full',
    
    // Flexbox utilities
    'justify-content-center': 'justify-center',
    'justify-content-between': 'justify-between',
    'align-items-center': 'items-center',
    'd-flex': 'flex',
    'd-block': 'block',
    'd-none': 'hidden',
    
    // Text utilities
    'text-center': 'text-center', // Keep as is
    'text-left': 'text-left',     // Keep as is
    'text-right': 'text-right',   // Keep as is
    
    // Margin utilities
    'mt-1': 'mt-1',
    'mt-2': 'mt-2', 
    'mt-3': 'mt-3',
    'mt-4': 'mt-4',
    'mt-5': 'mt-5',
    'mb-1': 'mb-1',
    'mb-2': 'mb-2',
    'mb-3': 'mb-3',
    'mb-4': 'mb-4',
    'mb-5': 'mb-5'
};

// Function to replace Bootstrap classes
function replaceBootstrapClasses(content) {
    let updatedContent = content;
    
    // Replace class mappings
    Object.entries(classMappings).forEach(([bootstrap, custom]) => {
        const regex = new RegExp(`\\b${bootstrap}\\b`, 'g');
        updatedContent = updatedContent.replace(regex, custom);
    });
    
    // Special cases for complex replacements
    updatedContent = updatedContent
        // Replace row + justify-content-center with flex justify-center
        .replace(/class="([^"]*\b)row\s+justify-content-center([^"]*)"/g, 'class="$1flex justify-center$2"')
        // Replace row with flex flex-wrap
        .replace(/class="([^"]*\b)row([^"]*)"/g, 'class="$1flex flex-wrap$2"')
        // Clean up multiple spaces
        .replace(/\s+/g, ' ')
        .replace(/class="\s+/, 'class="')
        .replace(/\s+"/, '"');
    
    return updatedContent;
}

// Function to process a single file
function processFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const updatedContent = replaceBootstrapClasses(content);
        
        if (content !== updatedContent) {
            fs.writeFileSync(filePath, updatedContent);
            console.log(`✅ Updated: ${path.basename(filePath)}`);
            return true;
        } else {
            console.log(`⏭️  No changes: ${path.basename(filePath)}`);
            return false;
        }
    } catch (error) {
        console.error(`❌ Error processing ${filePath}:`, error.message);
        return false;
    }
}

// Find all template files
function findTemplateFiles(dir) {
    const files = [];
    
    function scanDirectory(currentDir) {
        const items = fs.readdirSync(currentDir);
        
        items.forEach(item => {
            const fullPath = path.join(currentDir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                scanDirectory(fullPath);
            } else if (item.endsWith('.tpl')) {
                files.push(fullPath);
            }
        });
    }
    
    scanDirectory(dir);
    return files;
}

// Main execution
function main() {
    const templateDir = 'templates/custom-whmcs-theme';
    
    if (!fs.existsSync(templateDir)) {
        console.error('❌ Template directory not found:', templateDir);
        return;
    }
    
    const templateFiles = findTemplateFiles(templateDir);
    console.log(`📁 Found ${templateFiles.length} template files`);
    
    let updatedCount = 0;
    templateFiles.forEach(filePath => {
        if (processFile(filePath)) {
            updatedCount++;
        }
    });
    
    console.log(`🎉 Bootstrap removal completed!`);
    console.log(`📊 Updated ${updatedCount} files`);
}

main();
