// Kunden Saree Shoppe - Premium JavaScript with Complete Mobile Support
// Enhanced interactions, theme consistency, and mobile-first design

class KundenPremium {
    constructor() {
        this.themeColors = {
            primary: '#1BA89C',
            primaryDark: '#0E8F83',
            primaryLight: '#E8F6F5',
            whatsapp: '#25D366',
            whatsappDark: '#128C7E'
        };
        
        this.isMobile = window.innerWidth < 768;
        this.isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        
        this.init();
    }

    init() {
        // Initialize all premium features
        this.setupNavigation();
        this.setupWhatsApp();
        this.setupAnimations();
        this.setupParallax();
        this.setup3DEffects();
        this.setupScrollEffects();
        this.setupMobileMenu();
        this.setupScrollTop();
        this.setupMobileOptimizations();
        this.setupLazyLoading();
        
        // Setup smooth scroll for navigation links
        this.setupSmoothScroll();
        
        // Setup form handling
        this.setupForms();
        
        // Setup product interactions
        this.setupProductInteractions();
        
        // Listen for mobile menu clicks
        this.setupMobileMenuClickHandlers();
        
        console.log('Kunden Premium initialized - Mobile:', this.isMobile, 'Touch:', this.isTouchDevice);
    }

    setupNavigation() {
        // Floating navigation with glass effect
        const nav = document.getElementById('mainNav');
        if (!nav) return;
        
        let lastScroll = 0;
        let scrollTimeout;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // Add scrolled class when not at top
            if (currentScroll > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            
            // Hide/show nav on scroll for desktop
            if (!this.isMobile) {
                clearTimeout(scrollTimeout);
                
                if (currentScroll > lastScroll && currentScroll > 200) {
                    nav.style.transform = 'translateY(-100%)';
                    nav.style.transition = 'transform 0.3s ease';
                } else {
                    nav.style.transform = 'translateY(0)';
                }
                
                // Delay showing navbar again
                scrollTimeout = setTimeout(() => {
                    nav.style.transform = 'translateY(0)';
                }, 150);
            }
            
            lastScroll = currentScroll;
        });
        
        // Fix for mobile scrolling issue
        if (this.isMobile) {
            nav.style.transform = 'translateY(0)';
        }
    }

    setupMobileMenu() {
        // Mobile menu toggle functionality
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                mobileMenu.classList.toggle('hidden');
                
                // Toggle icon
                const isHidden = mobileMenu.classList.contains('hidden');
                if (isHidden) {
                    mobileMenuBtn.innerHTML = `
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    `;
                } else {
                    mobileMenuBtn.innerHTML = `
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    `;
                }
            });
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!mobileMenu.classList.contains('hidden') && 
                    !mobileMenu.contains(e.target) && 
                    !mobileMenuBtn.contains(e.target)) {
                    mobileMenu.classList.add('hidden');
                    mobileMenuBtn.innerHTML = `
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    `;
                }
            });
        }
    }

    setupMobileMenuClickHandlers() {
        // Close mobile menu when menu items are clicked
        document.addEventListener('click', (e) => {
            const mobileMenu = document.getElementById('mobileMenu');
            const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
            
            if (mobileMenu && e.target.closest('.mobile-menu a')) {
                mobileMenu.classList.add('hidden');
                if (mobileMenuBtn) {
                    mobileMenuBtn.innerHTML = `
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    `;
                }
            }
        });
    }

    setupWhatsApp() {
        // Enhanced WhatsApp integration with multiple inquiry types
        window.kundenPremium = this; // Make instance accessible globally
        
        // Main WhatsApp function
        this.openWhatsApp = (productName = '', price = '', inquiryType = 'general') => {
            const phoneNumbers = ['9371022225', '9665163182'];
            const currentHour = new Date().getHours();
            const isBusinessHour = currentHour >= 9 && currentHour <= 21;
            
            let message = `Hello Kunden Saree Shoppe,\n\n`;
            
            if (inquiryType === 'product' && productName && price) {
                message += `I'm interested in your "${productName}" (₹${price}). Could you please provide more details about availability, sizes, and customization options?\n\n`;
            } else if (inquiryType === 'directions') {
                message += `I need directions to your store at 1150, Bhawani Peth, Pune. Could you please provide directions from my location?\n\n`;
            } else if (inquiryType === 'general') {
                message += `I would like to inquire about your saree and suit collections. Could you please assist me with information about your products and services?\n\n`;
            } else if (inquiryType === 'custom') {
                message += `I'm interested in a custom design order. Could you please guide me through your custom design process and pricing?\n\n`;
            }
            
            message += `Thank you!`;
            
            if (!isBusinessHour) {
                message += `\n\nNote: I understand it's outside business hours (9 AM - 9 PM).`;
            }
            
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/91${phoneNumbers[0]}?text=${encodedMessage}`;
            
            window.open(whatsappUrl, '_blank');
        };
        
        // Expose to global scope
        window.openWhatsApp = this.openWhatsApp.bind(this);
    }

    setupAnimations() {
        // Initialize animations with theme consistency
        if (typeof anime !== 'undefined') {
            // Animate elements on scroll
            this.animateOnScroll();
            
            // Button hover animations (desktop only)
            this.setupButtonAnimations();
            
            // Counter animations for stats
            this.setupCounterAnimations();
        }
    }

    animateOnScroll() {
        // Observe elements for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Special animation for stats counters
                    if (entry.target.classList.contains('stats-counter') || 
                        entry.target.querySelector('.stats-counter')) {
                        this.animateCounter(entry.target);
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe all animate-on-scroll elements
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }

    animateCounter(element) {
        // Find counter elements
        const counters = element.querySelectorAll ? 
            element.querySelectorAll('.stats-counter') : 
            [element].filter(el => el.classList.contains('stats-counter'));
        
        counters.forEach(counter => {
            if (counter.classList.contains('animated')) return;
            
            const target = parseInt(counter.dataset.target) || 0;
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                    counter.classList.add('animated');
                }
                counter.textContent = Math.floor(current) + (counter.textContent.includes('+') ? '+' : '');
            }, 16);
        });
    }

    setupButtonAnimations() {
        if (this.isMobile) return; // Disable hover animations on mobile
        
        const buttons = document.querySelectorAll('.btn-premium, .buy-now-btn, .phone-button');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                anime({
                    targets: button,
                    scale: 1.05,
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            });

            button.addEventListener('mouseleave', () => {
                anime({
                    targets: button,
                    scale: 1,
                    duration: 300,
                    easing: 'easeOutQuart'
                });
            });
        });
    }

    setupCounterAnimations() {
        // Setup counter animations with IntersectionObserver
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.stats-counter');
                    counters.forEach(counter => {
                        if (!counter.classList.contains('animated')) {
                            this.animateCounter(counter);
                        }
                    });
                }
            });
        }, { threshold: 0.5 });

        // Observe stats sections
        document.querySelectorAll('.stats-counter').forEach(counter => {
            if (counter.parentElement) {
                counterObserver.observe(counter.parentElement);
            }
        });
    }

    setupParallax() {
        // Parallax scrolling effects for desktop
        if (this.isMobile) return;
        
        const parallaxElements = document.querySelectorAll('.parallax');
        
        const handleParallax = () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const rate = scrolled * -0.3;
                element.style.transform = `translate3d(0, ${rate}px, 0)`;
            });
        };
        
        // Debounce for performance
        const debouncedParallax = this.debounce(handleParallax, 10);
        window.addEventListener('scroll', debouncedParallax);
    }

    setup3DEffects() {
        // 3D hover effects for product cards (desktop only)
        if (this.isMobile) return;
        
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / centerY * -5;
                const rotateY = (x - centerX) / centerX * 5;
                
                card.style.transform = `
                    perspective(1000px) 
                    rotateX(${rotateX}deg) 
                    rotateY(${rotateY}deg) 
                    scale3d(1.02, 1.02, 1.02)
                `;
                card.style.transition = 'transform 0.1s ease';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
                card.style.transition = 'transform 0.5s ease';
            });
        });
    }

    setupScrollEffects() {
        // Scroll-triggered animations for elements
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        
        const checkScroll = () => {
            animatedElements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < window.innerHeight - elementVisible) {
                    element.classList.add('animate-in');
                }
            });
        };
        
        // Initial check
        checkScroll();
        
        // Check on scroll with debounce
        const debouncedCheck = this.debounce(checkScroll, 10);
        window.addEventListener('scroll', debouncedCheck);
    }

    setupScrollTop() {
        // Smooth scroll-to-top functionality
        const scrollTopBtn = document.getElementById('scrollTopBtn');
        if (!scrollTopBtn) return;
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    setupMobileOptimizations() {
        // Mobile-specific optimizations
        
        // Reduce animations on mobile for better performance
        if (this.isMobile) {
            document.body.classList.add('mobile-optimized');
            
            // Disable complex animations on mobile
            const styles = document.createElement('style');
            styles.textContent = `
                .mobile-optimized .product-card {
                    transform: none !important;
                    transition: transform 0.2s ease !important;
                }
                
                .mobile-optimized .product-card:hover {
                    transform: translateY(-5px) !important;
                }
                
                @media (max-width: 768px) {
                    .btn-premium:hover,
                    .buy-now-btn:hover,
                    .phone-button:hover {
                        transform: none !important;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
        
        // Handle window resize
        window.addEventListener('resize', this.debounce(() => {
            this.isMobile = window.innerWidth < 768;
            
            if (this.isMobile) {
                document.body.classList.add('mobile-optimized');
            } else {
                document.body.classList.remove('mobile-optimized');
            }
        }, 250));
        
        // Prevent zoom on double-tap (iOS)
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (event) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                event.preventDefault();
            }
            lastTouchEnd = now;
        }, false);
    }

    setupLazyLoading() {
        // Lazy loading for images
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        
                        // Handle loading
                        img.onload = () => {
                            img.classList.add('loaded');
                            img.removeAttribute('data-src');
                        };
                        
                        imageObserver.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.01
            });
            
            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }
    }

    setupSmoothScroll() {
        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href === '#') return;
                
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    // Close mobile menu if open
                    const mobileMenu = document.getElementById('mobileMenu');
                    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
                        if (mobileMenuBtn) {
                            mobileMenuBtn.innerHTML = `
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                                    <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                                </svg>
                            `;
                        }
                    }
                    
                    // Smooth scroll to target
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupForms() {
        // Form handling for inquiry forms
        const forms = document.querySelectorAll('form[id$="Form"]');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Basic validation
                const requiredFields = form.querySelectorAll('[required]');
                let isValid = true;
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        field.classList.add('border-red-500');
                        isValid = false;
                    } else {
                        field.classList.remove('border-red-500');
                    }
                });
                
                if (!isValid) {
                    this.showNotification('Please fill in all required fields.', 'error');
                    return;
                }
                
                // Get form data
                const formData = new FormData(form);
                const data = {};
                formData.forEach((value, key) => {
                    data[key] = value;
                });
                
                // Create WhatsApp message from form data
                let message = `New Inquiry from Website:\n\n`;
                message += `Name: ${data.name || 'Not provided'}\n`;
                message += `Phone: ${data.phone || 'Not provided'}\n`;
                if (data.email) message += `Email: ${data.email}\n`;
                if (data.interest) message += `Interest: ${data.interest}\n`;
                if (data.message) message += `Message: ${data.message}\n`;
                
                // Open WhatsApp
                const encodedMessage = encodeURIComponent(message);
                const whatsappUrl = `https://wa.me/919371022225?text=${encodedMessage}`;
                window.open(whatsappUrl, '_blank');
                
                // Show success message
                this.showNotification('Opening WhatsApp to send your inquiry!', 'success');
                
                // Reset form after successful submission
                form.reset();
            });
        });
    }

    setupProductInteractions() {
        // Setup product image lightbox
        const productImages = document.querySelectorAll('[onclick*="openLightbox"]');
        
        productImages.forEach(imageBtn => {
            const originalOnClick = imageBtn.getAttribute('onclick');
            if (originalOnClick) {
                const match = originalOnClick.match(/openLightbox\('([^']+)',\s*'([^']+)'\)/);
                if (match) {
                    const [_, imageSrc, title] = match;
                    imageBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.openLightbox(imageSrc, title);
                    });
                }
            }
        });
        
        // Setup buy now buttons
        const buyButtons = document.querySelectorAll('[onclick*="openWhatsApp"][onclick*="Buy Now"]');
        
        buyButtons.forEach(button => {
            const originalOnClick = button.getAttribute('onclick');
            if (originalOnClick) {
                const match = originalOnClick.match(/openWhatsApp\('([^']+)',\s*'([^']+)'/);
                if (match) {
                    const [_, productName, price] = match;
                    button.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.openWhatsApp(productName, price, 'product');
                    });
                }
            }
        });
    }

    // Product filtering functionality
    filterProducts(category) {
        const products = document.querySelectorAll('.product-item');
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        if (products.length === 0 || filterButtons.length === 0) return;
        
        // Update active filter button
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-filter') === category || 
                btn.textContent.toLowerCase().includes(category.toLowerCase())) {
                btn.classList.add('active');
            }
        });
        
        // Filter products
        products.forEach(product => {
            const productCategories = product.dataset.category || '';
            
            if (category === 'all' || 
                productCategories.includes(category) || 
                (category === 'poona' && productCategories.includes('poona'))) {
                
                // Show product
                product.style.display = 'block';
                product.style.opacity = '0';
                product.style.transform = 'translateY(20px)';
                
                // Animate in
                setTimeout(() => {
                    product.style.opacity = '1';
                    product.style.transform = 'translateY(0)';
                    product.style.transition = 'all 0.5s ease';
                }, 50);
                
            } else {
                // Hide product
                product.style.opacity = '0';
                product.style.transform = 'translateY(-20px)';
                product.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    product.style.display = 'none';
                }, 300);
            }
        });
    }

    // Lightbox functionality for product images
    openLightbox(imageSrc, title) {
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4';
        lightbox.style.opacity = '0';
        lightbox.style.transition = 'opacity 0.3s ease';
        
        lightbox.innerHTML = `
            <div class="relative max-w-4xl w-full">
                <button class="absolute -top-12 right-0 text-white text-3xl hover:text-${this.themeColors.primary} transition-colors z-10" aria-label="Close">
                    &times;
                </button>
                <img src="${imageSrc}" alt="${title}" class="w-full h-auto max-h-[70vh] object-contain rounded-lg shadow-2xl">
                <h3 class="text-white text-2xl font-display font-semibold mt-6 text-center">${title}</h3>
                <button onclick="kundenPremium.openWhatsApp('${title.replace(/'/g, "\\'")}', 'Price on request', 'product')" 
                        class="mt-6 mx-auto block bg-gradient-to-r from-${this.themeColors.primary} to-${this.themeColors.primaryDark} text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-all">
                    Inquire on WhatsApp
                </button>
            </div>
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Fade in
        setTimeout(() => {
            lightbox.style.opacity = '1';
        }, 10);
        
        // Close lightbox
        const closeLightbox = () => {
            lightbox.style.opacity = '0';
            setTimeout(() => {
                if (lightbox.parentNode) {
                    document.body.removeChild(lightbox);
                    document.body.style.overflow = '';
                }
            }, 300);
        };
        
        // Close on button click
        lightbox.querySelector('button').addEventListener('click', closeLightbox);
        
        // Close on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });
    }

    // Notification system
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
        
        if (type === 'success') {
            notification.className += ' bg-green-100 text-green-800 border border-green-200';
        } else if (type === 'error') {
            notification.className += ' bg-red-100 text-red-800 border border-red-200';
        } else {
            notification.className += ' bg-blue-100 text-blue-800 border border-blue-200';
        }
        
        notification.textContent = message;
        notification.style.maxWidth = '320px';
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
            notification.classList.add('translate-x-0');
        }, 10);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('translate-x-0');
            notification.classList.add('translate-x-full');
            
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Utility function: Debounce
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
}

// Initialize premium experience when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize KundenPremium
    window.kundenPremium = new KundenPremium();
    
    // Expose filterProducts globally
    window.filterProducts = (category) => {
        if (window.kundenPremium) {
            window.kundenPremium.filterProducts(category);
        }
    };
    
    // Expose openLightbox globally
    window.openLightbox = (imageSrc, title) => {
        if (window.kundenPremium) {
            window.kundenPremium.openLightbox(imageSrc, title);
        }
    };
    
    console.log('Kunden Saree Shoppe - Premium Website Loaded');
});

// Mobile menu toggle function for inline onclick handlers
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.mobile-menu-btn');
    
    if (menu && btn) {
        menu.classList.toggle('hidden');
        
        if (menu.classList.contains('hidden')) {
            btn.innerHTML = `
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            `;
        } else {
            btn.innerHTML = `
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
            `;
        }
    }
}

// Fallback for older browsers
if (!window.requestAnimationFrame) {
    window.requestAnimationFrame = function(callback) {
        return setTimeout(callback, 1000 / 60);
    };
}

// Performance monitoring
if ('performance' in window) {
    const perfObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.duration > 100) {
                console.warn('Slow operation detected:', entry.name, entry.duration);
            }
        }
    });
    
    perfObserver.observe({ entryTypes: ['longtask'] });
}