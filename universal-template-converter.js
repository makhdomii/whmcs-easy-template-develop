#!/usr/bin/env node

/**
 * Universal Template Converter
 * Automatically converts ALL WHMCS template files to HTML preview files
 */

const fs = require('fs');
const path = require('path');

console.log('🔄 Universal Template Converter started...');

// Template configuration
const templateConfig = {
    // Base templates that don't need special handling
    baseTemplates: [
        'login.tpl',
        'register.tpl',
        'homepage.tpl',
        'clientareadetails.tpl',
        'clientareainvoices.tpl',
        'clientareaservices.tpl',
        'clientareasupporttickets.tpl',
        'clientareadomains.tpl',
        'clientareaproductdetails.tpl',
        'clientareainvoices.tpl'
    ],
    
    // Special templates that need custom handling
    specialTemplates: {
        'header.tpl': null, // Skip - included in other templates
        'footer.tpl': null, // Skip - included in other templates
        'includes/head.tpl': null, // Skip - included in other templates
    },
    
    // Template-specific configurations
    templateSettings: {
        'login.tpl': { 
            title: 'Login',
            navActive: 'login',
            mockData: { loggedin: false, error: '', loginattempts: '' }
        },
        'register.tpl': { 
            title: 'Register',
            navActive: 'register',
            mockData: { loggedin: false, error: '', firstname: '', lastname: '', email: '' }
        },
        'homepage.tpl': { 
            title: 'Homepage',
            navActive: 'homepage',
            mockData: { loggedin: false, clientname: 'John Doe', clientsstats: { productsnumactive: 3, numdueinvoices: 2, numactivetickets: 1 } }
        },
        'clientareadetails.tpl': { 
            title: 'Account Details',
            navActive: 'profile',
            mockData: { loggedin: true, client: { firstname: 'John', lastname: 'Doe', email: 'john@example.com', id: 123 } }
        },
        'clientareainvoices.tpl': { 
            title: 'Invoices',
            navActive: 'invoices',
            mockData: { loggedin: true, invoices: [], clientsstats: { numdueinvoices: 2, numpaidinvoices: 5 } }
        },
        'clientareaservices.tpl': { 
            title: 'Services',
            navActive: 'services',
            mockData: { loggedin: true, services: [], clientsstats: { productsnumactive: 3, domainsnumactive: 2 } }
        }
    }
};

// Function to get all template files
function getAllTemplateFiles() {
    const templateDir = 'templates/custom-whmcs-theme';
    const files = [];
    
    function scanDirectory(dir) {
        const items = fs.readdirSync(dir);
        items.forEach(item => {
            const fullPath = path.join(dir, item);
            const stat = fs.statSync(fullPath);
            
            if (stat.isDirectory()) {
                scanDirectory(fullPath);
            } else if (item.endsWith('.tpl')) {
                files.push(fullPath);
            }
        });
    }
    
    if (fs.existsSync(templateDir)) {
        scanDirectory(templateDir);
    }
    
    return files;
}

// Function to process template content
function processTemplateContent(content, templateName) {
    const config = templateConfig.templateSettings[templateName] || templateConfig.templateSettings['login.tpl'];
    
    let processedContent = content;
    
    // Remove WHMCS includes
    processedContent = processedContent
        .replace(/\{include file="\$template\/includes\/header\.tpl"\}/g, '')
        .replace(/\{include file="\$template\/includes\/footer\.tpl"\}/g, '')
        .replace(/\{include file="\$template\/includes\/head\.tpl"\}/g, '');
    
    // Replace WHMCS variables with mock data
    Object.entries(config.mockData).forEach(([key, value]) => {
        const regex = new RegExp(`\\{\\$${key}\\}`, 'g');
        processedContent = processedContent.replace(regex, value);
    });
    
    // Replace common WHMCS variables
    processedContent = processedContent
        .replace(/\{\$WEB_ROOT\}/g, '')
        .replace(/\{\$companyname\}/g, 'Your Company')
        .replace(/\{\$template\}/g, 'custom-whmcs-theme')
        .replace(/\{\$smarty\.server\.PHP_SELF\}/g, '#')
        .replace(/\{\$currentpagelinkback\}/g, '');
    
    // Process Smarty conditionals
    processedContent = processSmartyConditionals(processedContent, config.mockData);
    
    // Remove remaining Smarty syntax
    processedContent = processedContent.replace(/\{[^}]*\}/g, '');
    
    return processedContent;
}

// Function to process Smarty conditionals
function processSmartyConditionals(content, mockData) {
    // Handle {if $loggedin}...{else}...{/if}
    content = content.replace(/\{if \$loggedin\}[\s\S]*?\{else\}[\s\S]*?\{\/if\}/g, (match) => {
        if (mockData.loggedin) {
            // Extract content between {if $loggedin} and {else}
            const ifMatch = match.match(/\{if \$loggedin\}([\s\S]*?)\{else\}/);
            return ifMatch ? ifMatch[1] : '';
        } else {
            // Extract content between {else} and {/if}
            const elseMatch = match.match(/\{else\}([\s\S]*?)\{\/if\}/);
            return elseMatch ? elseMatch[1] : '';
        }
    });
    
    // Handle simple {if $variable}...{/if}
    content = content.replace(/\{if \$(\w+)\}[\s\S]*?\{\/if\}/g, (match, variable) => {
        if (mockData[variable]) {
            return match.replace(/\{if \$\w+\}/, '').replace(/\{\/if\}/, '');
        }
        return '';
    });
    
    // Handle {foreach} loops
    content = content.replace(/\{foreach from=\$\w+ item=\w+\}[\s\S]*?\{\/foreach\}/g, (match) => {
        // For now, just remove foreach loops - can be enhanced later
        return '';
    });
    
    return content;
}

// Function to generate HTML structure
function generateHtmlStructure(templateName, content) {
    const config = templateConfig.templateSettings[templateName] || templateConfig.templateSettings['login.tpl'];
    
    const header = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.title} - WHMCS Theme Development</title>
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
                    <a href="login.html" class="${config.navActive === 'login' ? 'active' : ''}">Login</a>
                    <a href="register.html" class="${config.navActive === 'register' ? 'active' : ''}">Register</a>
                    <a href="homepage.html" class="${config.navActive === 'homepage' ? 'active' : ''}">Homepage</a>
                    <a href="dashboard.html">Dashboard</a>
                    <a href="services.html" class="${config.navActive === 'services' ? 'active' : ''}">Services</a>
                    <a href="invoices.html" class="${config.navActive === 'invoices' ? 'active' : ''}">Invoices</a>
                    <a href="support.html">Support</a>
                    <a href="profile.html" class="${config.navActive === 'profile' ? 'active' : ''}">Profile</a>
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

    return header + '\n' + content + '\n' + footer;
}

// Function to convert template
function convertTemplate(tplPath) {
    try {
        const templateName = path.basename(tplPath);
        const relativePath = path.relative('templates/custom-whmcs-theme', tplPath);
        
        // Skip special templates
        if (templateConfig.specialTemplates[relativePath] === null) {
            console.log(`⏭️  Skipping: ${relativePath}`);
            return;
        }
        
        const tplContent = fs.readFileSync(tplPath, 'utf8');
        const processedContent = processTemplateContent(tplContent, templateName);
        const htmlContent = generateHtmlStructure(templateName, processedContent);
        
        // Determine output path
        const outputPath = path.join('dev', `${templateName.replace('.tpl', '.html')}`);
        
        // Ensure directory exists
        const outputDir = path.dirname(outputPath);
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }
        
        fs.writeFileSync(outputPath, htmlContent);
        console.log(`✅ Converted: ${relativePath} → ${path.basename(outputPath)}`);
        
    } catch (error) {
        console.error(`❌ Error converting ${tplPath}:`, error.message);
    }
}

// Function to sync CSS and JS files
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

// Main execution
function main() {
    console.log('📁 Discovering template files...');
    const templateFiles = getAllTemplateFiles();
    
    console.log(`Found ${templateFiles.length} template files`);
    console.log('🔄 Converting templates...');
    
    // Sync assets first
    syncAssets();
    
    // Convert all templates
    templateFiles.forEach(convertTemplate);
    
    console.log('🎉 All templates converted successfully!');
    console.log('📋 Available preview pages:');
    
    // List generated files
    const generatedFiles = templateFiles
        .map(f => path.basename(f).replace('.tpl', '.html'))
        .filter(f => !templateConfig.specialTemplates[f.replace('.html', '.tpl')])
        .sort();
    
    generatedFiles.forEach(file => {
        console.log(`   • ${file}`);
    });
}

// Watch mode
function watchMode() {
    console.log('👀 Starting watch mode...');
    
    main(); // Initial conversion
    
    const templateDir = 'templates/custom-whmcs-theme';
    fs.watch(templateDir, { recursive: true }, (eventType, filename) => {
        if (filename && (filename.endsWith('.tpl') || filename.endsWith('.css') || filename.endsWith('.js'))) {
            console.log(`🔄 File changed: ${filename}`);
            
            if (filename.endsWith('.tpl')) {
                const fullPath = path.join(templateDir, filename);
                convertTemplate(fullPath);
            } else {
                syncAssets();
            }
        }
    });
    
    console.log('🚀 Watch mode active! Edit templates and see changes instantly.');
    console.log('Press Ctrl+C to stop...');
}

// Command line arguments
const args = process.argv.slice(2);
if (args.includes('--watch') || args.includes('-w')) {
    watchMode();
} else {
    main();
}
