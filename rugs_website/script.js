document.addEventListener('DOMContentLoaded', () => {
    
    // ===== NAVBAR FUNCTIONALITY =====
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(74, 4, 4, 0.98)';
            navbar.style.padding = '10px 0';
        } else {
            navbar.style.background = 'rgba(74, 4, 4, 0.95)';
            navbar.style.padding = '20px 0';
        }
    });

    // Mobile Menu Toggle
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu when link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // ===== SCROLL REVEAL ANIMATION =====
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== SHOPPING CART FUNCTIONALITY =====
    initializeCart();
    
    // ===== FORM VALIDATION =====
    setupFormValidation();
    
    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    setupSmoothScroll();
    
    // ===== ANALYTICS TRACKING =====
    setupAnalytics();
});

// ===== CART MANAGEMENT =====
function initializeCart() {
    // Load cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    updateCartCount();
}

function addToCart(productId) {
    // Get product details (this would typically come from a database)
    const products = {
        1: { id: 1, name: 'Contemporary Wool Collection', price: 799, image: 'assets/images/Wool-1920x1080.jpg' },
        2: { id: 2, name: 'Hemp Mix Collection', price: 599, image: 'assets/images/Wool-Sorting.jpg' },
        3: { id: 3, name: 'Traditional Tibetan Collection', price: 1299, image: 'assets/images/Wool-1920x1080.jpg' }
    };
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products[productId];
    
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        showNotification(`${product.name} added to cart!`);
    }
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update cart badge if it exists
    const cartBadge = document.getElementById('cart-count');
    if (cartBadge) {
        cartBadge.textContent = totalItems;
        cartBadge.style.display = totalItems > 0 ? 'block' : 'none';
    }
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

function updateCartQuantity(productId, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id === productId);
    
    if (item && quantity > 0) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        loadCart();
    }
}

function loadCart() {
    const cartContainer = document.getElementById('cart-items');
    if (!cartContainer) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>$${item.price}</p>
                </div>
                <div class="item-controls">
                    <input type="number" min="1" value="${item.quantity}" 
                        onchange="updateCartQuantity(${item.id}, this.value)">
                    <button onclick="removeFromCart(${item.id})" class="btn-remove">Remove</button>
                </div>
                <div class="item-total">$${itemTotal.toFixed(2)}</div>
            </div>
        `;
    });
    
    cartContainer.innerHTML = html;
    
    // Update total
    const totalElement = document.getElementById('cart-total');
    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
}

// ===== FORM VALIDATION =====
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            let isValid = true;
            const inputs = form.querySelectorAll('[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });
            
            if (isValid) {
                // Validate email format
                const emailInputs = form.querySelectorAll('input[type="email"]');
                emailInputs.forEach(input => {
                    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
                    if (!isValidEmail) {
                        isValid = false;
                        input.classList.add('error');
                    } else {
                        input.classList.remove('error');
                    }
                });
            }
            
            if (!isValid) {
                e.preventDefault();
                showNotification('Please fill in all required fields correctly.', 'error');
            } else {
                // Allow form to submit to server (Formspree, etc.)
                showNotification('Thank you! We\'ll get back to you shortly.');
            }
        });
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInUp 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== SMOOTH SCROLL =====
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ===== ANALYTICS TRACKING =====
function setupAnalytics() {
    // Track page views
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            page_title: document.title,
            page_path: window.location.pathname
        });
    }
}

// Track product views
function trackProductView(productId, productName) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'view_item', {
            value: productId,
            items: [{ item_id: productId, item_name: productName }]
        });
    }
}

// Track add to cart
function trackAddToCart(productId, productName, price) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'add_to_cart', {
            value: price,
            items: [{ item_id: productId, item_name: productName, price: price }]
        });
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100px);
            opacity: 0;
        }
    }
    
    input.error {
        border-color: #f44336 !important;
        background-color: #ffebee;
    }
`;
document.head.appendChild(style);

// ===== IMAGE SLIDESHOW FUNCTIONALITY =====
let slideIndex = 1;
let slideTimer = null;

// Initialize slideshow
function initSlideshow() {
    const slides = document.querySelectorAll('.slide');
    // build indicators dynamically to match number of slides
    buildIndicators(slides.length);
    showSlide(slideIndex);
    autoSlide();
}

function buildIndicators(count) {
    const container = document.querySelector('.slide-indicators');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const span = document.createElement('span');
        span.className = 'indicator';
        span.setAttribute('role', 'button');
        span.setAttribute('tabindex', '0');
        span.setAttribute('aria-label', `Go to slide ${i + 1}`);
        // use closure to capture index
        span.addEventListener('click', () => currentSlide(i + 1));
        span.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                currentSlide(i + 1);
            }
        });
        container.appendChild(span);
    }
}

// Show specific slide using 'active' class for smooth transitions
function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    if (slides.length === 0) return;

    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));

    const current = slides[slideIndex - 1];
    const currentIndicator = indicators[slideIndex - 1];
    if (current) current.classList.add('active');
    if (currentIndicator) currentIndicator.classList.add('active');
}

// Change slide
function changeSlide(n) {
    clearTimeout(slideTimer);
    slideIndex += n;
    showSlide(slideIndex);
    autoSlide();
}

// Go to specific slide
function currentSlide(n) {
    clearTimeout(slideTimer);
    slideIndex = n;
    showSlide(slideIndex);
    autoSlide();
}

// Auto rotate slides (4 seconds)
function autoSlide() {
    slideTimer = setTimeout(() => {
        slideIndex++;
        showSlide(slideIndex);
        autoSlide();
    }, 4000); // Change slide every 4 seconds
}

// Initialize slideshow when DOM is ready
// Populate slides (detect images in folder) then initialize slideshow
async function populateSlidesFromFolder() {
    const wrapper = document.querySelector('.slideshow-wrapper');
    if (!wrapper) return;

    // If slides already present in DOM, don't overwrite
    if (wrapper.querySelectorAll('.slide').length > 0) return;

    const folderUrl = 'assets/images/slide_animation/';
    let files = [];

    // Try fetching directory index (works when server provides directory listing)
    try {
        const res = await fetch(folderUrl);
        if (res.ok) {
            const text = await res.text();
            const re = /href="([^"]+\.(?:jpg|jpeg|png|webp))"/gi;
            let m;
            while ((m = re.exec(text)) !== null) {
                const href = m[1];
                // normalize and avoid parent links
                if (href && !href.endsWith('/')) files.push(folderUrl + href);
            }
        }
    } catch (e) {
        // ignore
    }

    // If directory listing didn't work, try common filename patterns
    if (files.length === 0) {
        const baseNames = ['moderndesignrugs', 'moderndesignsrugs'];
        const exts = ['.jpg', '.jpeg', '.png', '.webp'];
        // try base names (no number) first
        baseNames.forEach(b => exts.forEach(ext => files.push(folderUrl + b + ext)));
        // try indexed variants up to 8
        for (let i = 1; i <= 8; i++) {
            baseNames.forEach(b => exts.forEach(ext => files.push(folderUrl + b + i + ext)));
        }
    }

    // Try loading each candidate and create slide on successful load
    const unique = Array.from(new Set(files));
    const loadPromises = unique.map(url => new Promise(resolve => {
        const img = new Image();
        img.src = url;
        img.onload = () => resolve({ url, ok: true });
        img.onerror = () => resolve({ url, ok: false });
    }));

    const results = await Promise.all(loadPromises);
    const added = results.filter(r => r.ok).map(r => r.url);

    // Append slides in the order found
    added.forEach((src, idx) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Slide ${idx + 1}`;
        const overlay = document.createElement('div');
        overlay.className = 'slide-overlay';
        slide.appendChild(img);
        slide.appendChild(overlay);
        wrapper.appendChild(slide);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', async () => {
        await populateSlidesFromFolder();
        initSlideshow();
    });
} else {
    (async () => { await populateSlidesFromFolder(); initSlideshow(); })();
}

// Pause/resume autoplay when user hovers the slideshow container
document.addEventListener('DOMContentLoaded', () => {
    const container = document.querySelector('.slideshow-container');
    if (!container) return;
    container.addEventListener('mouseenter', () => {
        clearTimeout(slideTimer);
    });
    container.addEventListener('mouseleave', () => {
        autoSlide();
    });
});

// Keyboard navigation (left/right arrows)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
        changeSlide(1);
    }
});
