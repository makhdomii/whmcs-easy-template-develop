#!/usr/bin/env node

/**
 * Template Converter
 * Converts WHMCS .tpl files to HTML preview files for development
 */

const fs = require('fs');
const path = require('path');

console.log('🔄 Template converter started...');

// Template mappings
const templateMappings = {
    'templates/custom-whmcs-theme/login.tpl': 'dev/login.html',
    'templates/custom-whmcs-theme/register.tpl': 'dev/register.html',
    'templates/custom-whmcs-theme/homepage.tpl': 'dev/homepage.html'
};

// Function to convert TPL to HTML
function convertTplToHtml(tplContent, templateName) {
    // Remove WHMCS-specific includes and replace with dev equivalents
    let htmlContent = tplContent
        .replace(/\{include file="\$template\/includes\/header\.tpl"\}/g, getDevHeader(templateName))
        .replace(/\{include file="\$template\/includes\/footer\.tpl"\}/g, getDevFooter())
        
        // Replace WHMCS variables with mock data
        .replace(/\{\$WEB_ROOT\}/g, '')
        .replace(/\{\$companyname\}/g, 'Your Company')
        .replace(/\{\$clientname\}/g, 'John Doe')
        .replace(/\{\$loggedin\}/g, 'false')
        .replace(/\{\$error\}/g, '')
        .replace(/\{\$loginattempts\}/g, '')
        
        // Replace Smarty conditionals with static content
        .replace(/\{if \$loggedin\}[\s\S]*?\{else\}[\s\S]*?\{\/if\}/g, (match) => {
            // Extract else content (for non-logged users)
            const elseMatch = match.match(/\{else\}([\s\S]*?)\{\/if\}/);
            return elseMatch ? elseMatch[1] : '';
        })
        
        // Replace simple if statements
        .replace(/\{if \$error\}[\s\S]*?\{\/if\}/g, '')
        .replace(/\{if \$loginattempts\}[\s\S]*?\{\/if\}/g, '')
        
        // Remove remaining Smarty syntax
        .replace(/\{[^}]*\}/g, '');

    return htmlContent;
}

// Get development header for specific template
function getDevHeader(templateName) {
    const activeClass = templateName === 'login' ? 'active' : '';
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${templateName.charAt(0).toUpperCase() + templateName.slice(1)} - WHMCS Theme Development</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/dev.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <!-- Development Navigation -->
    <nav class="dev-nav">
        <div class="container">
            <div class="dev-nav-content">
                <h3>WHMCS Theme Development</h3>
                <div class="dev-nav-links">
                    <a href="index.html">Homepage</a>
                    <a href="login.html" class="${templateName === 'login' ? 'active' : ''}">Login</a>
                    <a href="dashboard.html">Dashboard</a>
                    <a href="services.html">Services</a>
                    <a href="invoices.html">Invoices</a>
                    <a href="support.html">Support</a>
                    <a href="profile.html">Profile</a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="site-main">`;
}

// Get development footer
function getDevFooter() {
    return `    </main>

    <script src="js/custom.js"></script>
    <script src="js/dev.js"></script>
</body>
</html>`;
}

// Function to convert and save template
function convertTemplate(sourcePath, destPath) {
    try {
        if (fs.existsSync(sourcePath)) {
            const tplContent = fs.readFileSync(sourcePath, 'utf8');
            const templateName = path.basename(sourcePath, '.tpl');
            const htmlContent = convertTplToHtml(tplContent, templateName);
            
            // Ensure destination directory exists
            const destDir = path.dirname(destPath);
            if (!fs.existsSync(destDir)) {
                fs.mkdirSync(destDir, { recursive: true });
            }
            
            fs.writeFileSync(destPath, htmlContent);
            console.log(`✅ Converted: ${sourcePath} → ${destPath}`);
        } else {
            console.log(`⚠️  Source not found: ${sourcePath}`);
        }
    } catch (error) {
        console.error(`❌ Error converting ${sourcePath}:`, error.message);
    }
}

// Initial conversion
console.log('📁 Initial template conversion...');
Object.entries(templateMappings).forEach(([source, dest]) => {
    convertTemplate(source, dest);
});

// Watch for changes
console.log('👀 Watching for template changes...');
const watcher = require('fs').watch('templates/custom-whmcs-theme/', { recursive: true }, (eventType, filename) => {
    if (filename && filename.endsWith('.tpl')) {
        const sourcePath = path.join('templates/custom-whmcs-theme', filename);
        console.log(`🔄 Template changed: ${filename}`);
        
        // Find matching HTML file
        const destPath = templateMappings[sourcePath];
        if (destPath) {
            convertTemplate(sourcePath, destPath);
        }
    }
});

watcher.on('error', error => console.error('❌ Watcher error:', error));

console.log('🚀 Template converter is running!');
console.log('Edit .tpl files in templates/custom-whmcs-theme/ and they will auto-convert to HTML');
console.log('Press Ctrl+C to stop...');
