#!/usr/bin/env node

/**
 * Auto Sync All Templates
 * Automatically discovers and syncs ALL template files
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Auto Sync All Templates started...');

// Auto-discover and convert all templates
function autoSyncAll() {
    const templateDir = 'templates/custom-whmcs-theme';
    const devDir = 'dev';
    
    if (!fs.existsSync(templateDir)) {
        console.error('❌ Template directory not found:', templateDir);
        return;
    }
    
    // Ensure dev directory exists
    if (!fs.existsSync(devDir)) {
        fs.mkdirSync(devDir, { recursive: true });
    }
    
    // Find all .tpl files
    const tplFiles = findTemplateFiles(templateDir);
    console.log(`📁 Found ${tplFiles.length} template files`);
    
    // Convert each template
    tplFiles.forEach(tplFile => {
        convertTemplateFile(tplFile);
    });
    
    // Sync assets
    syncAssets();
    
    console.log('🎉 Auto sync completed!');
}

// Recursively find all .tpl files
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

// Convert a single template file
function convertTemplateFile(tplPath) {
    try {
        const templateName = path.basename(tplPath, '.tpl');
        const relativePath = path.relative('templates/custom-whmcs-theme', tplPath);
        
        // Skip header, footer, and includes
        if (templateName === 'header' || templateName === 'footer' || relativePath.startsWith('includes/')) {
            console.log(`⏭️  Skipping: ${relativePath}`);
            return;
        }
        
        const tplContent = fs.readFileSync(tplPath, 'utf8');
        const htmlContent = createHtmlFromTemplate(tplContent, templateName);
        
        // Create output path
        const outputPath = path.join('dev', `${templateName}.html`);
        
        // Ensure directory exists
        const outputDir = path.dirname(outputPath);
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }
        
        fs.writeFileSync(outputPath, htmlContent);
        console.log(`✅ Created: ${templateName}.html`);
        
    } catch (error) {
        console.error(`❌ Error converting ${tplPath}:`, error.message);
    }
}

// Create HTML from template content
function createHtmlFromTemplate(tplContent, templateName) {
    // Process template content
    let processedContent = tplContent
        // Remove includes
        .replace(/\{include file="\$template\/includes\/header\.tpl"\}/g, '')
        .replace(/\{include file="\$template\/includes\/footer\.tpl"\}/g, '')
        // Replace variables
        .replace(/\{\$WEB_ROOT\}/g, '')
        .replace(/\{\$companyname\}/g, 'Your Company')
        .replace(/\{\$clientname\}/g, 'John Doe')
        .replace(/\{\$loggedin\}/g, 'false')
        .replace(/\{\$error\}/g, '')
        .replace(/\{\$loginattempts\}/g, '')
        // Remove conditionals (simplified)
        .replace(/\{if \$loggedin\}[\s\S]*?\{else\}[\s\S]*?\{\/if\}/g, (match) => {
            const elseMatch = match.match(/\{else\}([\s\S]*?)\{\/if\}/);
            return elseMatch ? elseMatch[1] : '';
        })
        .replace(/\{if \$error\}[\s\S]*?\{\/if\}/g, '')
        .replace(/\{if \$loginattempts\}[\s\S]*?\{\/if\}/g, '')
        // Remove remaining Smarty syntax
        .replace(/\{[^}]*\}/g, '');
    
    // Generate full HTML
    const title = templateName.charAt(0).toUpperCase() + templateName.slice(1).replace(/([A-Z])/g, ' $1');
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} - WHMCS Theme Development</title>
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
                    <a href="register.html" class="${templateName === 'register' ? 'active' : ''}">Register</a>
                    <a href="homepage.html" class="${templateName === 'homepage' ? 'active' : ''}">Homepage</a>
                    <a href="dashboard.html">Dashboard</a>
                    <a href="services.html" class="${templateName === 'clientareaservices' ? 'active' : ''}">Services</a>
                    <a href="invoices.html" class="${templateName === 'clientareainvoices' ? 'active' : ''}">Invoices</a>
                    <a href="support.html">Support</a>
                    <a href="profile.html" class="${templateName === 'clientareadetails' ? 'active' : ''}">Profile</a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="site-main">
${processedContent}
    </main>

    <script src="js/custom.js"></script>
    <script src="js/dev.js"></script>
</body>
</html>`;
}

// Sync CSS and JS assets
function syncAssets() {
    const assets = [
        { source: 'templates/custom-whmcs-theme/css/style.css', dest: 'dev/css/style.css' },
        { source: 'templates/custom-whmcs-theme/js/custom.js', dest: 'dev/js/custom.js' }
    ];
    
    assets.forEach(({ source, dest }) => {
        try {
            if (fs.existsSync(source)) {
                const destDir = path.dirname(dest);
                if (!fs.existsSync(destDir)) {
                    fs.mkdirSync(destDir, { recursive: true });
                }
                fs.copyFileSync(source, dest);
                console.log(`✅ Synced: ${path.basename(source)}`);
            }
        } catch (error) {
            console.error(`❌ Error syncing ${source}:`, error.message);
        }
    });
}

// Run the auto sync
autoSyncAll();
