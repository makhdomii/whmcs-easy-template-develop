#!/usr/bin/env node

/**
 * Enhanced Template Watcher
 * Watches WHMCS template files and converts them to HTML for dev preview
 */

const fs = require('fs');
const path = require('path');

console.log('🔄 Enhanced template watcher started...');

// Function to copy CSS/JS files
function copyFile(source, dest) {
    try {
        if (fs.existsSync(source)) {
            // Create destination directory if it doesn't exist
            const destDir = path.dirname(dest);
            if (!fs.existsSync(destDir)) {
                fs.mkdirSync(destDir, { recursive: true });
            }
            
            fs.copyFileSync(source, dest);
            console.log(`✅ Copied: ${source} → ${dest}`);
        }
    } catch (error) {
        console.error(`❌ Error copying ${source}:`, error.message);
    }
}

// Function to convert TPL to HTML
function convertTplToHtml(tplContent, templateName) {
    // Remove WHMCS-specific includes
    let processedContent = tplContent
        .replace(/\{include file="\$template\/includes\/header\.tpl"\}/g, '')
        .replace(/\{include file="\$template\/includes\/footer\.tpl"\}/g, '')
        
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

    // Now wrap with full HTML structure
    const htmlContent = getDevHeader(templateName) + '\n' + processedContent + '\n' + getDevFooter();
    
    return htmlContent;
}

// Get development header for specific template
function getDevHeader(templateName) {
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

// Function to watch directory
function watchDirectory(dir) {
    console.log(`👀 Watching: ${dir}`);
    
    fs.watch(dir, { recursive: true }, (eventType, filename) => {
        if (filename && (filename.endsWith('.tpl') || filename.endsWith('.css') || filename.endsWith('.js'))) {
            const sourcePath = path.join(dir, filename);
            console.log(`🔄 File changed: ${filename}`);
            
            if (filename.endsWith('.css')) {
                // Copy CSS files
                const destPath = path.join('dev', 'css', filename);
                copyFile(sourcePath, destPath);
            } else if (filename.endsWith('.js')) {
                // Copy JS files
                const destPath = path.join('dev', 'js', filename);
                copyFile(sourcePath, destPath);
            } else if (filename.endsWith('.tpl')) {
                // Convert TPL files to HTML
                const templateName = path.basename(filename, '.tpl');
                const destPath = path.join('dev', `${templateName}.html`);
                convertTemplate(sourcePath, destPath);
            }
        }
    });
}

// Start watching
const templateDir = 'templates/custom-whmcs-theme';
if (fs.existsSync(templateDir)) {
    watchDirectory(templateDir);
    console.log('🚀 Watching for changes...');
    console.log('Edit files in templates/custom-whmcs-theme/ and they will auto-convert to dev/');
    console.log('Press Ctrl+C to stop...');
} else {
    console.error('❌ Template directory not found:', templateDir);
}
