/**
 * Custom WHMCS Theme JavaScript
 * Version: 1.0.0
 * Author: Your Name
 */

(function() {
    'use strict';

    // Theme configuration
    const config = {
        animations: {
            duration: 300,
            easing: 'ease-in-out'
        },
        breakpoints: {
            mobile: 768,
            tablet: 1024,
            desktop: 1200
        }
    };

    /**
     * Main Theme Class
     */
    class WHMCSTheme {
        constructor() {
            this.init();
        }

        init() {
            this.setupEventListeners();
            this.initializeComponents();
            this.setupAnimations();
            this.setupFormValidation();
            this.setupResponsiveFeatures();
        }

        setupEventListeners() {
            // DOM ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.onDOMReady());
            } else {
                this.onDOMReady();
            }

            // Window events
            window.addEventListener('resize', this.debounce(() => this.handleResize(), 250));
            window.addEventListener('scroll', this.throttle(() => this.handleScroll(), 16));
        }

        onDOMReady() {
            this.setupSmoothScrolling();
            this.setupNavigation();
            this.setupCards();
            this.setupButtons();
            this.setupForms();
        }

        initializeComponents() {
            // Initialize all interactive components
            this.initializeTooltips();
            this.initializeModals();
            this.initializeDropdowns();
        }

        setupAnimations() {
            // Intersection Observer for animations
            if ('IntersectionObserver' in window) {
                const observerOptions = {
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                };

                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                            // Remove observer after animation
                            observer.unobserve(entry.target);
                        }
                    });
                }, observerOptions);

                // Observe elements with animation classes
                document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
                    observer.observe(el);
                });
            }
        }

        setupSmoothScrolling() {
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    const href = anchor.getAttribute('href');
                    if (href === '#') return;

                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
                        const targetPosition = target.offsetTop - headerHeight - 20;

                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        setupNavigation() {
            // Mobile menu toggle
            const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
            const mobileMenu = document.querySelector('.mobile-menu');

            if (mobileMenuToggle && mobileMenu) {
                mobileMenuToggle.addEventListener('click', () => {
                    mobileMenu.classList.toggle('active');
                    mobileMenuToggle.classList.toggle('active');
                });
            }

            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (mobileMenu && !mobileMenu.contains(e.target) && !mobileMenuToggle?.contains(e.target)) {
                    mobileMenu.classList.remove('active');
                    mobileMenuToggle?.classList.remove('active');
                }
            });
        }

        setupCards() {
            // Card hover effects
            document.querySelectorAll('.card, .service-card').forEach(card => {
                card.addEventListener('mouseenter', () => {
                    card.style.willChange = 'transform, box-shadow';
                });

                card.addEventListener('mouseleave', () => {
                    card.style.willChange = 'auto';
                });
            });
        }

        setupButtons() {
            // Button loading states
            document.querySelectorAll('.btn[type="submit"], .btn[data-loading]').forEach(button => {
                button.addEventListener('click', (e) => {
                    if (button.type === 'submit' || button.hasAttribute('data-loading')) {
                        this.setButtonLoading(button);
                    }
                });
            });

            // Button ripple effect
            document.querySelectorAll('.btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    this.createRippleEffect(e, button);
                });
            });
        }

        setupForms() {
            // Form validation
            document.querySelectorAll('form').forEach(form => {
                form.addEventListener('submit', (e) => {
                    if (!this.validateForm(form)) {
                        e.preventDefault();
                    }
                });

                // Real-time validation
                form.querySelectorAll('input, textarea, select').forEach(field => {
                    field.addEventListener('blur', () => {
                        this.validateField(field);
                    });
                });
            });
        }

        setupFormValidation() {
            // Custom validation rules
            this.validationRules = {
                email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                phone: /^[\+]?[1-9][\d]{0,15}$/,
                password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
            };
        }

        setupResponsiveFeatures() {
            // Responsive image loading
            this.setupResponsiveImages();
            
            // Mobile-specific features
            if (window.innerWidth <= config.breakpoints.mobile) {
                this.setupMobileFeatures();
            }
        }

        setupResponsiveImages() {
            // Lazy loading for images
            if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            if (img.dataset.src) {
                                img.src = img.dataset.src;
                                img.classList.remove('lazy');
                                imageObserver.unobserve(img);
                            }
                        }
                    });
                });

                document.querySelectorAll('img[data-src]').forEach(img => {
                    imageObserver.observe(img);
                });
            }
        }

        setupMobileFeatures() {
            // Touch-friendly interactions
            document.querySelectorAll('.card, .btn').forEach(element => {
                element.style.webkitTapHighlightColor = 'rgba(0, 0, 0, 0.1)';
            });
        }

        initializeTooltips() {
            // Simple tooltip implementation
            document.querySelectorAll('[data-tooltip]').forEach(element => {
                element.addEventListener('mouseenter', (e) => {
                    this.showTooltip(e.target, e.target.dataset.tooltip);
                });

                element.addEventListener('mouseleave', () => {
                    this.hideTooltip();
                });
            });
        }

        initializeModals() {
            // Modal functionality
            document.querySelectorAll('[data-modal]').forEach(trigger => {
                trigger.addEventListener('click', (e) => {
                    e.preventDefault();
                    const modalId = trigger.dataset.modal;
                    this.openModal(modalId);
                });
            });

            // Close modal on backdrop click
            document.addEventListener('click', (e) => {
                if (e.target.classList.contains('modal-backdrop')) {
                    this.closeModal(e.target);
                }
            });
        }

        initializeDropdowns() {
            // Dropdown functionality
            document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    const dropdown = toggle.nextElementSibling;
                    if (dropdown && dropdown.classList.contains('dropdown-menu')) {
                        dropdown.classList.toggle('show');
                    }
                });
            });

            // Close dropdowns when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.dropdown')) {
                    document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
                        menu.classList.remove('show');
                    });
                }
            });
        }

        // Utility Methods
        validateForm(form) {
            let isValid = true;
            const fields = form.querySelectorAll('input[required], textarea[required], select[required]');

            fields.forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });

            return isValid;
        }

        validateField(field) {
            const value = field.value.trim();
            const type = field.type;
            let isValid = true;

            // Clear previous validation
            field.classList.remove('is-invalid', 'is-valid');

            // Required field check
            if (field.hasAttribute('required') && !value) {
                this.showFieldError(field, 'This field is required');
                isValid = false;
            }
            // Email validation
            else if (type === 'email' && value && !this.validationRules.email.test(value)) {
                this.showFieldError(field, 'Please enter a valid email address');
                isValid = false;
            }
            // Phone validation
            else if (type === 'tel' && value && !this.validationRules.phone.test(value)) {
                this.showFieldError(field, 'Please enter a valid phone number');
                isValid = false;
            }
            // Password validation
            else if (type === 'password' && value && !this.validationRules.password.test(value)) {
                this.showFieldError(field, 'Password must be at least 8 characters with uppercase, lowercase, and number');
                isValid = false;
            }
            else if (value) {
                field.classList.add('is-valid');
            }

            return isValid;
        }

        showFieldError(field, message) {
            field.classList.add('is-invalid');
            
            // Remove existing error message
            const existingError = field.parentNode.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }

            // Add new error message
            const errorDiv = document.createElement('div');
            errorDiv.className = 'field-error';
            errorDiv.textContent = message;
            field.parentNode.appendChild(errorDiv);
        }

        setButtonLoading(button) {
            const originalText = button.textContent;
            button.disabled = true;
            button.classList.add('loading');
            button.textContent = 'Loading...';

            // Remove loading state after 3 seconds (or when form is submitted)
            setTimeout(() => {
                button.disabled = false;
                button.classList.remove('loading');
                button.textContent = originalText;
            }, 3000);
        }

        createRippleEffect(e, button) {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            button.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        }

        showTooltip(element, text) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = text;
            document.body.appendChild(tooltip);

            const rect = element.getBoundingClientRect();
            tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';

            setTimeout(() => tooltip.classList.add('show'), 10);
        }

        hideTooltip() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        }

        openModal(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        }

        closeModal(modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }

        handleResize() {
            // Handle responsive changes
            if (window.innerWidth <= config.breakpoints.mobile) {
                this.setupMobileFeatures();
            }
        }

        handleScroll() {
            // Scroll-based animations and effects
            const scrollY = window.scrollY;
            
            // Header background on scroll
            const header = document.querySelector('.site-header');
            if (header) {
                if (scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            }
        }

        // Utility functions
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }

        throttle(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        }
    }

    // Initialize theme when DOM is ready
    const theme = new WHMCSTheme();

    // Expose theme instance globally for debugging
    window.WHMCSTheme = theme;

})();
