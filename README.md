# WHMCS Theme Development

A complete local development environment for creating and testing WHMCS themes before deployment. This project provides automated synchronization between WHMCS template files and a local development environment for faster theme development.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- A modern web browser
- Text editor (VS Code recommended)
- Administrator privileges (for Windows symbolic links)

### Installation

1. **Clone or download this project**
   ```bash
   git clone <your-repo-url>
   cd whmcs-theme
   ```

2. **Install development dependencies**
   ```bash
   cd dev
   npm install
   ```

3. **Set up file synchronization (Choose one method)**

   **Option A: Symbolic Links (Recommended for Windows)**
   ```bash
   # Run as Administrator
   setup-dev-links.bat
   ```

   **Option B: File Watcher**
   ```bash
   # In one terminal
   node watch-templates.js
   
   # In another terminal
   cd dev
   npm start
   ```

4. **Start development server**
   ```bash
   cd dev
   npm start
   ```

5. **Open your browser**
   - The development server will automatically open at `http://localhost:3000`
   - You'll see the homepage with development navigation

## 📁 Project Structure

```
whmcs-theme/
├── templates/
│   └── custom-whmcs-theme/          # Your WHMCS theme files
│       ├── css/
│       │   ├── style.css            # Main stylesheet
│       │   └── custom.css           # Custom overrides
│       ├── js/
│       │   └── custom.js            # Theme JavaScript
│       ├── images/                  # Theme images
│       ├── includes/
│       │   └── head.tpl             # Common head template
│       ├── *.tpl                    # WHMCS template files
│       └── theme.yaml               # Theme configuration
├── dev/                             # Development environment
│   ├── index.html                   # Homepage preview
│   ├── login.html                   # Login page preview
│   ├── dashboard.html               # Dashboard preview
│   ├── clientareadetails.html       # Client details preview
│   ├── clientareainvoices.html      # Invoices preview
│   ├── clientareaservices.html      # Services preview
│   ├── services.html                # Services page preview
│   ├── register.html                # Registration preview
│   ├── css/
│   │   ├── dev.css                  # Development-specific styles
│   │   └── style.css                # Synced from templates
│   ├── js/
│   │   ├── dev.js                   # Development tools
│   │   └── custom.js                # Synced from templates
│   ├── images/                      # Development images
│   ├── node_modules/                # Development dependencies
│   └── package.json                 # Development dependencies
├── auto-sync-all.js                 # Bulk synchronization script
├── watch-templates.js               # File watcher for templates
├── sync-dev.js                      # Advanced sync script
├── setup-dev-links.bat              # Windows symbolic links setup
├── universal-template-converter.js  # Template converter
├── convert-templates.js             # Template conversion utilities
├── remove-bootstrap.js              # Bootstrap removal utility
├── sync-login.js                    # Login-specific sync
├── README.md                        # Main documentation
├── README-DEV.md                    # Development setup guide
└── .gitignore                       # Git ignore rules
```

## 🛠️ Development Workflow

### 1. Local Development
- Edit files in `templates/custom-whmcs-theme/`
- Changes automatically sync to `dev/` folder
- Preview changes in real-time in your browser
- Use development tools for debugging

### 2. Available Commands

**From the `dev/` directory:**

```bash
# Start development server with live reload
npm start

# Run one-time sync from templates
npm run sync

# Start file watcher for continuous sync
npm run sync:watch

# Build for production
npm run build

# Preview built theme
npm run preview

# Deploy preparation
npm run deploy

# Start development with sync
npm run dev

# Start development with file watcher
npm run dev:watch
```

**From the root directory:**

```bash
# Set up symbolic links (Windows - run as Administrator)
setup-dev-links.bat

# Watch for template changes and sync
node watch-templates.js

# Advanced sync with better error handling
node sync-dev.js

# Convert templates (if needed)
node universal-template-converter.js
```

### 3. Development Features

- **Automatic Sync**: Changes in templates automatically appear in dev environment
- **Live Reload**: Changes automatically refresh in browser
- **Development Navigation**: Easy switching between pages
- **Mock Data**: Realistic preview data
- **Console Tools**: Debug commands available in browser console
- **Responsive Testing**: Test on different screen sizes
- **Multiple Sync Options**: Choose between symbolic links or file watchers

## 🎨 Theme Customization

### CSS Variables (Design Tokens)
The theme uses CSS custom properties for easy customization:

```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --font-family-base: 'Inter', sans-serif;
  /* ... more variables */
}
```

### Template Structure
WHMCS templates follow this structure:
- `header.tpl` - Site header
- `footer.tpl` - Site footer
- `homepage.tpl` - Dashboard/homepage
- `clientareadetails.tpl` - Client details
- `clientareainvoices.tpl` - Invoices page
- `clientareaservices.tpl` - Services page

## 🔧 Development Tools

### Browser Console Commands
Open browser console (F12) and use these commands:

```javascript
// Refresh the preview
refreshPreview()

// Toggle mock data indicators
toggleMockData()

// Toggle development tools
toggleDevelopmentTools()

// Navigate to specific page
navigateTo('dashboard')
```

### Keyboard Shortcuts
- `Ctrl/Cmd + R` - Refresh preview
- `Ctrl/Cmd + M` - Toggle mock data
- `Ctrl/Cmd + D` - Toggle development tools

## 📱 Responsive Design

The theme is built mobile-first with responsive breakpoints:
- Mobile: ≤ 768px
- Tablet: ≤ 1024px
- Desktop: > 1024px

## 🎯 WHMCS Integration

### Template Syntax
WHMCS uses Smarty templating:

```smarty
{* Variables *}
{$clientname}
{$companyname}

{* Conditionals *}
{if $loggedin}
    Welcome back!
{else}
    Please login
{/if}

{* Loops *}
{foreach from=$services item=service}
    <div>{$service.productname}</div>
{/foreach}
```

### Deployment Process

1. **Test locally** using the development environment
2. **Build the theme** for production
3. **Upload to WHMCS** server:
   ```bash
   # Copy theme files to WHMCS templates directory
   cp -r templates/custom-whmcs-theme /path/to/whmcs/templates/
   ```
4. **Activate in WHMCS Admin**:
   - Go to Setup → General Settings → Template
   - Select your custom theme

## 🧪 Testing

### Browser Testing
- Chrome/Chromium
- Firefox
- Safari
- Edge

### Device Testing
- Desktop (1920x1080, 1366x768)
- Tablet (768x1024, 1024x768)
- Mobile (375x667, 414x896)

### Feature Testing
- [ ] Login/logout functionality
- [ ] Form submissions
- [ ] Navigation
- [ ] Responsive design
- [ ] Cross-browser compatibility

## 📚 Resources

### WHMCS Documentation
- [WHMCS Theme Development](https://developers.whmcs.com/themes/)
- [Smarty Template Engine](https://www.smarty.net/)
- [WHMCS Hooks](https://developers.whmcs.com/hooks/)

### Design Resources
- [Bootstrap Documentation](https://getbootstrap.com/)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Responsive Design](https://web.dev/responsive-web-design-basics/)

## 🐛 Troubleshooting

### Common Issues

**Development server won't start:**
```bash
# Check if port 3000 is available (Windows)
netstat -ano | findstr :3000

# Try different port
cd dev
browser-sync start --server --files "**/*.{html,css,js}" --port 3001
```

**Symbolic links not working (Windows):**
- Run `setup-dev-links.bat` as Administrator
- Ensure Developer Mode is enabled in Windows Settings
- Check if your system supports symbolic links

**File sync not working:**
```bash
# Check if file watcher is running
node watch-templates.js

# Manual sync
cd dev
npm run sync
```

**CSS not loading:**
- Check if files are synced from templates to dev folder
- Verify CSS file exists in both locations
- Check browser console for errors
- Hard refresh browser (Ctrl+F5)

**JavaScript errors:**
- Check browser console
- Verify file paths in both templates and dev folders
- Check for syntax errors
- Ensure files are properly synced

**Changes not appearing:**
- Check if sync is working (look for console messages)
- Verify you're editing files in `templates/custom-whmcs-theme/`
- Restart file watcher if using that method
- Check file permissions

### Getting Help

1. Check browser console for errors
2. Verify file paths and permissions
3. Check if sync is working properly
4. Review README-DEV.md for detailed setup instructions
5. Check WHMCS documentation
6. Review theme structure

## 📄 License

MIT License - feel free to use this for your WHMCS theme development.

## 🔄 File Synchronization Methods

This project offers multiple ways to keep your WHMCS templates in sync with the development environment:

### Method 1: Symbolic Links (Recommended for Windows)
- **Setup**: Run `setup-dev-links.bat` as Administrator
- **Benefits**: Instant sync, no file copying
- **Best for**: Windows users who want the fastest sync

### Method 2: File Watcher
- **Setup**: Run `node watch-templates.js` in one terminal
- **Benefits**: Cross-platform, reliable sync
- **Best for**: Users who prefer file-based sync

### Method 3: Manual Sync
- **Setup**: Run `cd dev && npm run sync` when needed
- **Benefits**: Full control over when sync happens
- **Best for**: Users who want to sync only when needed

For detailed setup instructions, see [README-DEV.md](README-DEV.md).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly with both sync methods
5. Update documentation if needed
6. Submit a pull request

## 📚 Additional Resources

- [README-DEV.md](README-DEV.md) - Detailed development setup guide
- [WHMCS Theme Development](https://developers.whmcs.com/themes/)
- [Smarty Template Engine](https://www.smarty.net/)

---

**Happy Theme Development! 🎨**
