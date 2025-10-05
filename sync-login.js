#!/usr/bin/env node

/**
 * Quick Sync Script - Login Template
 * Manually sync the login.tpl to login.html for testing
 */

const fs = require('fs');
const path = require('path');

console.log('🔄 Syncing login template...');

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

    // Get full HTML structure
    const header = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - WHMCS Theme Development</title>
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
                    <a href="login.html" class="active">Login</a>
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

    const footer = `    </main>

    <script src="js/custom.js"></script>
    <script src="js/dev.js"></script>
</body>
</html>`;

    return header + '\n' + processedContent + '\n' + footer;
}

// Sync the login template
try {
    const sourcePath = 'templates/custom-whmcs-theme/login.tpl';
    const destPath = 'dev/login.html';
    
    if (fs.existsSync(sourcePath)) {
        const tplContent = fs.readFileSync(sourcePath, 'utf8');
        const htmlContent = convertTplToHtml(tplContent, 'login');
        
        fs.writeFileSync(destPath, htmlContent);
        console.log(`✅ Synced: ${sourcePath} → ${destPath}`);
        console.log('🎉 Login page updated with styles and scripts!');
    } else {
        console.log(`❌ Source not found: ${sourcePath}`);
    }
} catch (error) {
    console.error('❌ Error:', error.message);
}
