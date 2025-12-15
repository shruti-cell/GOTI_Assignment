// Category Filter Functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Here you would typically filter products based on category
            // For now, we'll just add a visual feedback
            const category = this.getAttribute('data-category');
            console.log('Filtering by:', category);
        });
    });

    // Color Swatch Selection
    const colorSwatches = document.querySelectorAll('.color-swatch');
    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', function() {
            // Remove active class from siblings
            const siblings = this.parentElement.querySelectorAll('.color-swatch');
            siblings.forEach(s => s.classList.remove('active'));
            // Add active class to clicked swatch
            this.classList.add('active');
        });
    });

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe sections for fade-in animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Product Card Hover Effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
    });

    // Collection Item Hover Effects
    const collectionItems = document.querySelectorAll('.collection-item');
    collectionItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.05)';
                img.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });

    // Testimonial Card Animation
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Header Scroll Effect
    let lastScroll = 0;
    const header = document.querySelector('.main-header');
    const nav = document.querySelector('.main-nav');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
            nav.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
        } else {
            header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
            nav.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // Search Bar Focus Effect
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        searchInput.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    }

    // Button Ripple Effect
    const buttons = document.querySelectorAll('button, .cta-button, .shop-btn, .gift-btn, .promo-btn, .occasion-btn, .know-more-btn, .read-more-btn, .explore-more-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Image Lazy Loading
    const images = document.querySelectorAll('img');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => {
        if (img.dataset.src) {
            imageObserver.observe(img);
        }
    });

    // Counter Animation for Prices (if needed)
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.textContent = '₹' + Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Parallax Effect for Hero Section
    const heroLeft = document.querySelector('.hero-left');
    if (heroLeft) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            if (scrolled < 600) {
                heroLeft.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
        });
    }

    // Mobile Menu Toggle (if needed for mobile)
    const createMobileMenu = () => {
        const nav = document.querySelector('.main-nav');
        if (!nav) return;
        
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.mobile-menu-toggle')) {
                const toggle = document.createElement('button');
                toggle.className = 'mobile-menu-toggle';
                toggle.innerHTML = '☰';
                toggle.setAttribute('aria-label', 'Toggle menu');
                toggle.style.cssText = 'display: block; position: fixed; top: 80px; right: 20px; z-index: 1000; background: var(--teal-green); color: white; border: none; padding: 10px 15px; border-radius: 4px; font-size: 24px; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.2);';
                
                let isOpen = false;
                toggle.addEventListener('click', function() {
                    isOpen = !isOpen;
                    nav.style.display = isOpen ? 'flex' : 'none';
                    nav.style.flexDirection = 'column';
                    nav.style.position = 'fixed';
                    nav.style.top = '120px';
                    nav.style.right = '20px';
                    nav.style.background = 'white';
                    nav.style.padding = '20px';
                    nav.style.borderRadius = '8px';
                    nav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                    nav.style.zIndex = '999';
                    toggle.innerHTML = isOpen ? '✕' : '☰';
                });
                
                document.body.appendChild(toggle);
            }
        } else {
            const toggle = document.querySelector('.mobile-menu-toggle');
            if (toggle) {
                toggle.remove();
            }
            nav.style.display = 'flex';
            nav.style.flexDirection = 'row';
            nav.style.position = 'static';
            nav.style.background = 'var(--light-beige)';
            nav.style.padding = '15px 40px';
            nav.style.borderRadius = '0';
            nav.style.boxShadow = 'none';
        }
    };

    // Check on load and resize
    createMobileMenu();
    window.addEventListener('resize', createMobileMenu);
});

// Add ripple effect styles
const style = document.createElement('style');
style.textContent = `
    button, .cta-button, .shop-btn, .gift-btn, .promo-btn, .occasion-btn, .know-more-btn, .read-more-btn, .explore-more-btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

