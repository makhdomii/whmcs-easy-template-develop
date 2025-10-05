/**
 * Development Environment JavaScript
 * Additional functionality for local theme development and preview
 */

class WHMCSThemeDev {
  constructor() {
    this.init();
  }

  init() {
    this.setupDevelopmentFeatures();
    this.setupPreviewMode();
    this.setupMockData();
    this.setupAnimations();
    this.setupDevelopmentTools();
  }

  setupDevelopmentFeatures() {
    // Add development info panel
    this.addDevelopmentInfo();

    // Setup navigation highlighting
    this.setupNavigationHighlighting();

    // Add preview mode indicator
    this.addPreviewModeIndicator();
  }

  setupPreviewMode() {
    // Add preview mode banner
    // const previewBanner = document.createElement('div');
    // previewBanner.className = 'preview-mode';
    // previewBanner.innerHTML = '🔧 Development Mode';
    // document.body.appendChild(previewBanner);

    // Add development tools panel
    this.addDevelopmentToolsPanel();
  }

  setupMockData() {
    // Add mock data indicators
    const mockElements = document.querySelectorAll("[data-mock]");
    mockElements.forEach((element) => {
      element.classList.add("mock-data");
    });

    // Simulate loading states
    this.simulateLoadingStates();
  }

  setupAnimations() {
    // Setup intersection observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    }, observerOptions);

    // Observe elements with animation classes
    document
      .querySelectorAll(".fade-in, .slide-in-left, .slide-in-right")
      .forEach((el) => {
        observer.observe(el);
      });
  }

  setupDevelopmentTools() {
    // Add keyboard shortcuts
    this.setupKeyboardShortcuts();

    // Add console logging
    this.setupConsoleLogging();
  }

  addDevelopmentInfo() {
    // const infoPanel = document.createElement('div');
    // infoPanel.className = 'dev-info';
    // const main = document.querySelector('.site-main');
    // if (main) {
    //     main.insertBefore(infoPanel, main.firstChild);
    // }
  }

  addPreviewModeIndicator() {
    // Add status indicators to elements
    const statusElements = document.querySelectorAll("[data-status]");
    statusElements.forEach((element) => {
      const status = element.getAttribute("data-status");
      const indicator = document.createElement("span");
      indicator.className = `status-indicator ${status}`;
      element.insertBefore(indicator, element.firstChild);
    });
  }

  addDevelopmentToolsPanel() {
    const toolsPanel = document.createElement("div");
    toolsPanel.className = "dev-tools";
    toolsPanel.innerHTML = `
            <h6>Development Tools</h6>
            <ul>
                <li><a href="#" onclick="window.open('../templates/custom-whmcs-theme/css/style.css', '_blank')">Edit CSS</a></li>
                <li><a href="#" onclick="window.open('../templates/custom-whmcs-theme/js/custom.js', '_blank')">Edit JS</a></li>
                <li><a href="#" onclick="window.refreshPreview()">Refresh Preview</a></li>
                <li><a href="#" onclick="window.toggleMockData()">Toggle Mock Data</a></li>
            </ul>
        `;
    document.body.appendChild(toolsPanel);
  }

  setupNavigationHighlighting() {
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".dev-nav-links a");

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (
        href === currentPage ||
        (currentPage === "" && href === "index.html")
      ) {
        link.classList.add("active");
      }
    });
  }

  simulateLoadingStates() {
    // Add loading states to buttons
    const buttons = document.querySelectorAll(".btn");
    buttons.forEach((button) => {
      button.addEventListener("click", function (e) {
        if (!this.classList.contains("btn-loading")) {
          this.classList.add("btn-loading");
          this.style.position = "relative";

          const originalText = this.textContent;
          this.textContent = "Loading...";

          setTimeout(() => {
            this.classList.remove("btn-loading");
            this.textContent = originalText;
          }, 2000);
        }
      });
    });
  }

  setupKeyboardShortcuts() {
    document.addEventListener("keydown", (e) => {
      // Ctrl/Cmd + R: Refresh preview
      if ((e.ctrlKey || e.metaKey) && e.key === "r") {
        e.preventDefault();
        this.refreshPreview();
      }

      // Ctrl/Cmd + M: Toggle mock data
      if ((e.ctrlKey || e.metaKey) && e.key === "m") {
        e.preventDefault();
        this.toggleMockData();
      }

      // Ctrl/Cmd + D: Toggle development tools
      if ((e.ctrlKey || e.metaKey) && e.key === "d") {
        e.preventDefault();
        this.toggleDevelopmentTools();
      }
    });
  }

  setupConsoleLogging() {
    console.log(
      "%c🔧 WHMCS Theme Development Mode",
      "color: #007bff; font-size: 16px; font-weight: bold;"
    );
    console.log("%cAvailable commands:", "color: #28a745; font-weight: bold;");
    console.log("• refreshPreview() - Refresh the current page");
    console.log("• toggleMockData() - Toggle mock data indicators");
    console.log("• toggleDevelopmentTools() - Toggle development tools panel");
    console.log("• navigateTo(page) - Navigate to specific preview page");
  }

  refreshPreview() {
    window.location.reload();
  }

  toggleMockData() {
    const mockElements = document.querySelectorAll(".mock-data");
    mockElements.forEach((element) => {
      element.style.display = element.style.display === "none" ? "" : "none";
    });
    console.log(document.querySelector(".dev-nav").style.display);
    document.querySelector(".dev-nav").style.display = document
      .querySelector(".dev-nav")
      .style.display === "none"
      ? "block"
      : "none";
    console.log("Mock data visibility toggled");
  }

  toggleDevelopmentTools() {
    const toolsPanel = document.querySelector(".dev-tools");
    const previewBanner = document.querySelector(".preview-mode");

    if (toolsPanel) {
      toolsPanel.style.display =
        toolsPanel.style.display === "none" ? "block" : "none";
    }

    if (previewBanner) {
      previewBanner.style.display =
        previewBanner.style.display === "none" ? "block" : "none";
    }
  }

  navigateTo(page) {
    window.location.href = `${page}.html`;
  }

  // Public methods for console access
  static getInstance() {
    if (!window.whmcsDev) {
      window.whmcsDev = new WHMCSThemeDev();
    }
    return window.whmcsDev;
  }
}

// Global functions for console access
window.refreshPreview = () => WHMCSThemeDev.getInstance().refreshPreview();
window.toggleMockData = () => WHMCSThemeDev.getInstance().toggleMockData();
window.toggleDevelopmentTools = () =>
  WHMCSThemeDev.getInstance().toggleDevelopmentTools();
window.navigateTo = (page) => WHMCSThemeDev.getInstance().navigateTo(page);

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  WHMCSThemeDev.getInstance();
});

// Add CSS for loading states
const loadingStyles = document.createElement("style");
loadingStyles.textContent = `
    .btn-loading {
        opacity: 0.7;
        pointer-events: none;
    }
    
    .btn-loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 16px;
        height: 16px;
        margin: -8px 0 0 -8px;
        border: 2px solid transparent;
        border-top-color: currentColor;
        border-radius: 50%;
        animation: btnSpin 1s linear infinite;
    }
    
    @keyframes btnSpin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(loadingStyles);
