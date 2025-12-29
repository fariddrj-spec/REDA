/**
 * DIOLATA Scroll Animations & Product Rotation
 * Handles section reveals, product 3D rotation, and scroll interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // === SECTION REVEAL ANIMATIONS ===
    const sections = document.querySelectorAll('[data-diolata-section]');
    
    const observerOptions = {
        root: null,
        threshold: 0.3
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all sections
                sections.forEach(s => s.classList.remove('section-active'));
                // Add active class to current section
                entry.target.classList.add('section-active');
                
                // Handle product rotation if specified
                const productRotation = entry.target.getAttribute('data-product-view');
                if (productRotation) {
                    handleProductRotation(productRotation);
                }
                
                // Handle product visibility
                const productVisible = entry.target.getAttribute('data-product-visible');
                if (productVisible === 'false') {
                    hideProduct();
                } else {
                    showProduct();
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    // === PRODUCT 3D ROTATION ===
    const productContainer = document.getElementById('diolata-product-container');
    const productWrapper = document.getElementById('diolata-product-wrapper');

    function handleProductRotation(view) {
        if (!productContainer) return;
        
        if (view === 'back') {
            productContainer.classList.remove('show-front');
            productContainer.classList.add('show-back');
            if (window.innerWidth > 768) {
                productContainer.style.transform = 'translateX(-50px) scale(1.1)';
            }
        } else {
            productContainer.classList.remove('show-back');
            productContainer.classList.add('show-front');
            productContainer.style.transform = 'translateX(0) scale(1)';
        }
    }

    function hideProduct() {
        if (productWrapper) {
            productWrapper.style.opacity = '0';
            productWrapper.style.pointerEvents = 'none';
        }
    }

    function showProduct() {
        if (productWrapper) {
            productWrapper.style.opacity = '1';
            productWrapper.style.pointerEvents = 'auto';
        }
    }

    // === SMOOTH SCROLL FOR NAVIGATION LINKS ===
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // === MOBILE MENU TOGGLE ===
    const mobileMenuBtn = document.getElementById('diolata-mobile-menu-btn');
    const mobileMenu = document.getElementById('diolata-mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }

    // === PARALLAX EFFECT FOR PRODUCT ===
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking && productContainer) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const parallax = scrolled * 0.3;
                
                if (window.innerWidth > 768) {
                    productContainer.style.transform = `translateY(${parallax}px)`;
                }
                
                ticking = false;
            });
            
            ticking = true;
        }
    });

    // === PRODUCT VARIANT SELECTOR ===
    const variantSelectors = document.querySelectorAll('[data-variant-selector]');
    variantSelectors.forEach(selector => {
        selector.addEventListener('change', function() {
            const selectedVariant = this.value;
            const productForm = this.closest('form');
            
            if (productForm) {
                const variantInput = productForm.querySelector('[name="id"]');
                if (variantInput) {
                    variantInput.value = selectedVariant;
                }
            }
            
            // Update price if different variants have different prices
            updateProductPrice(selectedVariant);
        });
    });

    function updateProductPrice(variantId) {
        // This function would be connected to Shopify's variant system
        // For now, it's a placeholder for the actual implementation
        const priceElement = document.querySelector('[data-product-price]');
        if (priceElement) {
            // Price update logic would go here
            console.log('Variant selected:', variantId);
        }
    }

    // === NEWSLETTER FORM HANDLING ===
    const newsletterForm = document.getElementById('diolata-newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = newsletterForm.querySelector('input[type="email"]').value;
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            
            // Disable button during submission
            submitBtn.disabled = true;
            submitBtn.textContent = 'Subscribing...';
            
            try {
                // This would connect to Shopify's customer/newsletter endpoint
                // For now, it's a placeholder
                await fetch('/contact#newsletter-form', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: `contact[email]=${encodeURIComponent(email)}&contact[tags]=newsletter`
                });
                
                submitBtn.textContent = 'Subscribed! ✓';
                newsletterForm.reset();
                
                // Show success message
                showNotification('Welcome! Check your email for your 10% OFF code.', 'success');
            } catch (error) {
                submitBtn.textContent = 'Try Again';
                showNotification('Something went wrong. Please try again.', 'error');
            } finally {
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Subscribe';
                }, 3000);
            }
        });
    }

    // === NOTIFICATION SYSTEM ===
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `diolata-notification diolata-notification--${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            background: ${type === 'success' ? '#00D47E' : '#d946ef'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.75rem;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            z-index: 9999;
            animation: slideInUp 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutDown 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // === QUICK ADD TO CART ===
    const quickAddBtns = document.querySelectorAll('[data-quick-add]');
    quickAddBtns.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const productId = btn.getAttribute('data-product-id');
            const variantId = btn.getAttribute('data-variant-id');
            
            try {
                const response = await fetch('/cart/add.js', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        id: variantId,
                        quantity: 1
                    })
                });
                
                if (response.ok) {
                    showNotification('Added to cart!', 'success');
                    // Update cart count
                    updateCartCount();
                } else {
                    showNotification('Failed to add to cart', 'error');
                }
            } catch (error) {
                showNotification('Something went wrong', 'error');
            }
        });
    });

    async function updateCartCount() {
        try {
            const response = await fetch('/cart.js');
            const cart = await response.json();
            const cartCount = document.querySelector('[data-cart-count]');
            if (cartCount) {
                cartCount.textContent = cart.item_count;
            }
        } catch (error) {
            console.error('Failed to update cart count:', error);
        }
    }

    // === IMAGE LAZY LOADING ===
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));

    // === PREVENT ORPHAN TRANSITIONS ON PAGE LOAD ===
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

    console.log('🎨 DIOLATA Theme Loaded');
});

// === CSS ANIMATIONS (to be added to stylesheet) ===
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideOutDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
    
    body.menu-open {
        overflow: hidden;
    }
`;
document.head.appendChild(style);
