# Easy Development Setup - No More Copy-Pasting! 🚀

Choose one of these automated solutions to sync your WHMCS template changes to the dev environment:

## 🎯 **Option 1: Symbolic Links (Recommended)**

**Windows:**
```bash
# Run as Administrator
setup-dev-links.bat
```

**What it does:**
- Creates symbolic links between WHMCS templates and dev files
- Changes in `templates/custom-whmcs-theme/` automatically appear in `dev/`
- No copying needed - files are linked directly

**Usage:**
1. Run `setup-dev-links.bat` as Administrator
2. Start dev server: `cd dev && npm start`
3. Edit files in `templates/custom-whmcs-theme/`
4. See changes instantly in browser!

## 🔄 **Option 2: File Watcher Script**

```bash
# Install dependencies
cd dev
npm install

# Start file watcher (in one terminal)
node ../watch-templates.js

# Start dev server (in another terminal)
cd dev
npm start
```

**What it does:**
- Watches for changes in WHMCS template files
- Automatically copies changed files to dev folder
- Shows real-time sync status

## 🛠️ **Option 3: Advanced Sync with Dependencies**

```bash
# Install additional dependencies
cd dev
npm install chokidar-cli

# Start advanced sync
node ../sync-dev.js
```

**What it does:**
- More sophisticated file watching
- Better error handling
- Detailed sync logging

## 📋 **Quick Start Guide**

### **For Windows Users (Easiest):**
1. Right-click `setup-dev-links.bat` → "Run as administrator"
2. `cd dev && npm start`
3. Edit files in `templates/custom-whmcs-theme/`
4. See changes instantly! ✨

### **For Cross-Platform:**
1. `cd dev && npm install`
2. `node ../watch-templates.js` (in one terminal)
3. `cd dev && npm start` (in another terminal)
4. Edit and see changes automatically!

## 🎨 **What Gets Synced:**

- ✅ `templates/custom-whmcs-theme/css/style.css` → `dev/css/style.css`
- ✅ `templates/custom-whmcs-theme/js/custom.js` → `dev/js/custom.js`
- ✅ `templates/custom-whmcs-theme/*.tpl` → `dev/*.tpl`
- ✅ All template changes appear instantly in dev preview

## 🚀 **Benefits:**

- **No manual copying** - Changes sync automatically
- **Real-time preview** - See changes instantly in browser
- **Faster development** - Focus on coding, not file management
- **Error-free** - No missed updates or sync issues

## 🔧 **Troubleshooting:**

### **Symbolic Links Not Working:**
- Run as Administrator on Windows
- Check if your system supports symbolic links

### **File Watcher Not Detecting Changes:**
- Make sure you're editing files in `templates/custom-whmcs-theme/`
- Check console for error messages
- Restart the watcher script

### **Changes Not Appearing:**
- Hard refresh browser (Ctrl+F5)
- Check if files are being synced (look for console messages)
- Verify file paths are correct

---

**Choose your preferred method and start developing with ease!** 🎉
