// cart.js - the cart, shared by every page
//
// the cart is an array of items: { key, id, name, price, image, size, qty }
// it lives in memory while a page is open, and every change is also saved to
// localStorage so the cart is still there when you go to another page

const CART_KEY = 'outfitters-cart';
const MAX_QTY = 10;

let cart = loadCart();


function loadCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
}


// same product + same size is one line in the cart, so we just raise its qty
function addToCart(product, qty = 1, size = null) {
    const key = size ? `${product.id}-${size}` : product.id;
    const alreadyThere = cart.some(item => item.key === key);

    if (alreadyThere) {
        cart = cart.map(item =>
            item.key === key ? { ...item, qty: Math.min(item.qty + qty, MAX_QTY) } : item
        );
    } else {
        const { id, name, price, image } = product;
        cart = [...cart, { key, id, name, price, image, size, qty: Math.min(qty, MAX_QTY) }];
    }

    saveCart();
}

function removeFromCart(key) {
    cart = cart.filter(item => item.key !== key);
    saveCart();
}

function setQuantity(key, qty) {
    const safeQty = Math.min(Math.max(qty, 1), MAX_QTY);
    cart = cart.map(item => item.key === key ? { ...item, qty: safeQty } : item);
    saveCart();
}

function clearCart() {
    cart = [];
    saveCart();
}


// numbers used in the header, the cart page and the checkout page
const cartCount = () => cart.reduce((sum, item) => sum + item.qty, 0);
const cartTotal = () => cart.reduce((sum, item) => sum + item.price * item.qty, 0);

const formatPrice = amount => `PKR ${amount.toLocaleString('en-US')}`;


function updateCartBadge() {
    const badge = document.getElementById('cartCount');

    if (!badge) {
        return;
    }

    const count = cartCount();
    badge.textContent = count;
    badge.closest('a').setAttribute('aria-label', `Shopping bag, ${count} items`);
}

updateCartBadge();
