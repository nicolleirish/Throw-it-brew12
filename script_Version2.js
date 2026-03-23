// ===== MENU DATA =====
const menuItems = [
    {
        id: 1,
        name: "Espresso",
        description: "Strong and bold single shot",
        price: 2.50,
        image: "images/espresso.jpg"
    },
    {
        id: 2,
        name: "Cappuccino",
        description: "Smooth espresso with steamed milk",
        price: 4.00,
        image: "images/cappuccino.jpg"
    },
    {
        id: 3,
        name: "Latte",
        description: "Creamy espresso with velvety foam",
        price: 4.50,
        image: "images/latte.jpg"
    },
    {
        id: 4,
        name: "Americano",
        description: "Espresso diluted with hot water",
        price: 3.00,
        image: "images/americano.jpg"
    },
    {
        id: 5,
        name: "Mocha",
        description: "Espresso with chocolate and milk",
        price: 5.00,
        image: "images/mocha.jpg"
    },
    {
        id: 6,
        name: "Macchiato",
        description: "Espresso with just a touch of milk",
        price: 3.50,
        image: "images/macchiato.jpg"
    },
    {
        id: 7,
        name: "Flat White",
        description: "Velvety espresso and micro-foam",
        price: 4.75,
        image: "images/flat-white.jpg"
    },
    {
        id: 8,
        name: "Iced Coffee",
        description: "Cold and refreshing coffee",
        price: 3.75,
        image: "images/iced-coffee.jpg"
    }
];

// ===== CART STATE =====
let cart = [];

// ===== DOM ELEMENTS =====
const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

// Hamburger menu elements
const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('navbar');

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    updateCartUI();
});

// ===== ADD TO CART =====
function addToCart(productId) {
    const product = menuItems.find(item => item.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage();
    updateCartUI();
    showNotification('Added to cart!');
}

// ===== REMOVE FROM CART =====
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartUI();
}

// ===== UPDATE QUANTITY =====
function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        saveCartToStorage();
        updateCartUI();
    }
}

// ===== UPDATE CART UI =====
function updateCartUI() {
    updateCartCount();
    updateCartItems();
    updateCartTotal();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
    });
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = '$' + total.toFixed(2);
}

// ===== CART PANEL TOGGLE =====
cartBtn.addEventListener('click', () => {
    cartPanel.classList.add('active');
    cartOverlay.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartPanel.classList.remove('active');
    cartOverlay.classList.remove('active');
});

cartOverlay.addEventListener('click', () => {
    cartPanel.classList.remove('active');
    cartOverlay.classList.remove('active');
});

// ===== CLEAR CART =====
clearCartBtn.addEventListener('click', () => {
    if (cart.length > 0 && confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCartToStorage();
        updateCartUI();
        showNotification('Cart cleared!');
    }
});

// ===== CHECKOUT =====
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your order!\n\nTotal: $${total.toFixed(2)}\n\nYour coffee will be ready soon! ☕`);
    cart = [];
    saveCartToStorage();
    updateCartUI();
    cartPanel.classList.remove('active');
    cartOverlay.classList.remove('active');
});

// ===== LOCAL STORAGE =====
function saveCartToStorage() {
    localStorage.setItem('coffeeCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('coffeeCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// ===== HAMBURGER MENU TOGGLE =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navbar.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-container')) {
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
    }
});

// ===== NOTIFICATION =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background-color: #8B4513;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ===== CSS ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);