// HIGH HORSE APP LOGIC v2.0

const CACHE_KEY_AGE = 'highhorse_age_verified';
const CACHE_KEY_CART = 'highhorse_cart';

const state = {
    cart: []
};

// --- Core ---
document.addEventListener('DOMContentLoaded', () => {
    checkAge();
    loadCart();
    setupMobileMenu();
    createBackgroundIcons();

    // Inject Hero Image if available from previous steps
    // (In a real app, we'd just link the file directly)
    const heroSection = document.getElementById('hero');
    // Using a nice dark gradients by default in CSS, but let's see if we can load a local file dynamically if needed
});

// --- Background Cannabis Icons ---
function createBackgroundIcons() {
    const container = document.getElementById('bg-pattern');

    // Cannabis-related Font Awesome icons
    const cannabisIcons = [
        'fa-cannabis',      // Cannabis leaf
        'fa-joint',         // Joint (if available)
        'fa-leaf',          // Generic leaf
        'fa-seedling',      // Seedling/plant
        'fa-smoking',       // Smoking
        'fa-fire',          // Fire/lighter
        'fa-mortar-pestle', // Grinder representation
        'fa-prescription-bottle', // Container
    ];

    // Generate 40 random icons scattered across the screen
    for (let i = 0; i < 40; i++) {
        const icon = document.createElement('i');
        const randomIcon = cannabisIcons[Math.floor(Math.random() * cannabisIcons.length)];

        icon.className = `fas ${randomIcon} floating-cannabis-icon`;

        // Random positioning
        icon.style.left = `${Math.random() * 100}vw`;
        icon.style.top = `${Math.random() * 100}vh`;

        // Random size between 2rem and 8rem
        const size = Math.random() * 6 + 2;
        icon.style.fontSize = `${size}rem`;

        // Random animation duration for variety
        const duration = Math.random() * 15 + 15; // 15-30 seconds
        icon.style.animationDuration = `${duration}s`;

        // Random animation delay for staggered effect
        icon.style.animationDelay = `${Math.random() * 5}s`;

        container.appendChild(icon);
    }
}

// --- Age Gate ---
function checkAge() {
    if (localStorage.getItem(CACHE_KEY_AGE) === 'true') {
        document.getElementById('age-gate').style.display = 'none';
    }
}

function verifyAge() {
    localStorage.setItem(CACHE_KEY_AGE, 'true');
    document.getElementById('age-gate').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('age-gate').style.display = 'none';
    }, 500);
}

function exitSite() {
    window.location.href = "https://www.google.com";
}

// --- Mobile Menu ---
function setupMobileMenu() {
    const btn = document.getElementById('mobile-toggle');
    const menu = document.getElementById('nav-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('active');
        btn.classList.toggle('fa-bars');
        btn.classList.toggle('fa-times');
    });

    // Close on link click
    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            btn.classList.add('fa-bars');
            btn.classList.remove('fa-times');
        });
    });
}

// --- Cart System ---
function addToCart(name, price) {
    state.cart.push({ name, price });
    saveCart();
    updateCartDisplay();

    alert(`Added ${name} to cart!`);
}

function loadCart() {
    const saved = localStorage.getItem(CACHE_KEY_CART);
    if (saved) state.cart = JSON.parse(saved);
    updateCartDisplay();
}

function saveCart() {
    localStorage.setItem(CACHE_KEY_CART, JSON.stringify(state.cart));
}

function updateCartDisplay() {
    document.getElementById('cart-count').innerText = state.cart.length;
}

// Global scope exposure
window.verifyAge = verifyAge;
window.exitSite = exitSite;
window.addToCart = addToCart;
