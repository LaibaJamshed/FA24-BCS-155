// cart-page.js - draws the cart page from the cart array

const cartList = document.getElementById('cartList');
const cartEmpty = document.getElementById('cartEmpty');
const cartSummary = document.getElementById('cartSummary');
const summaryCount = document.getElementById('summaryCount');
const summaryTotal = document.getElementById('summaryTotal');


// turns characters like < and > into plain text, so a product name can never run as HTML
function escapeHtml(text) {
    const box = document.createElement('div');
    box.textContent = text;
    return box.innerHTML.replace(/"/g, '&quot;');
}


function cartRow(item) {
    const lineTotal = item.price * item.qty;
    const name = escapeHtml(item.name);

    return `
        <article class="cart-item" data-key="${escapeHtml(item.key)}">
            <img src="${escapeHtml(item.image)}" alt="${name}" class="cart-item-img">

            <div class="cart-item-info">
                <h2 class="cart-item-name">${name}</h2>
                ${item.size ? `<p class="cart-item-meta">Size: ${escapeHtml(item.size)}</p>` : ''}
                <p class="cart-item-meta">${formatPrice(item.price)} each</p>
            </div>

            <div class="qty">
                <button type="button" class="qty-btn" data-action="decrease"
                        aria-label="Decrease quantity of ${name}" ${item.qty <= 1 ? 'disabled' : ''}>-</button>
                <input type="number" class="qty-input" value="${item.qty}" min="1" max="${MAX_QTY}"
                       aria-label="Quantity of ${name}">
                <button type="button" class="qty-btn" data-action="increase"
                        aria-label="Increase quantity of ${name}" ${item.qty >= MAX_QTY ? 'disabled' : ''}>+</button>
            </div>

            <p class="cart-item-total">${formatPrice(lineTotal)}</p>

            <button type="button" class="remove" data-action="remove"
                    aria-label="Remove ${name} from the cart">Remove</button>
        </article>`;
}


function renderCart() {
    const isEmpty = cart.length === 0;

    cartEmpty.hidden = !isEmpty;
    cartSummary.hidden = isEmpty;

    cartList.innerHTML = cart.map(cartRow).join('');

    summaryCount.textContent = cartCount();
    summaryTotal.textContent = formatPrice(cartTotal());
}


// buttons inside the list are re-created on every render, so listen on the list
cartList.addEventListener('click', event => {
    const button = event.target.closest('button[data-action]');

    if (!button) {
        return;
    }

    const key = button.closest('.cart-item').dataset.key;
    const item = cart.find(entry => entry.key === key);

    if (button.dataset.action === 'remove') {
        removeFromCart(key);
    } else if (button.dataset.action === 'increase') {
        setQuantity(key, item.qty + 1);
    } else if (button.dataset.action === 'decrease') {
        setQuantity(key, item.qty - 1);
    }

    renderCart();
});

// typing a number in the quantity box
cartList.addEventListener('change', event => {
    if (!event.target.classList.contains('qty-input')) {
        return;
    }

    const key = event.target.closest('.cart-item').dataset.key;
    const typed = parseInt(event.target.value, 10);

    setQuantity(key, Number.isNaN(typed) ? 1 : typed);
    renderCart();
});


renderCart();