// checkout.js - order summary + form validation with regular expressions

const form = document.getElementById('checkoutForm');
const orderItems = document.getElementById('orderItems');
const orderTotal = document.getElementById('orderTotal');
const emptyNote = document.getElementById('checkoutEmpty');
const orderSuccess = document.getElementById('orderSuccess');
const loginNote = document.getElementById('loginNote');
const formError = document.getElementById('formError');
const fields = [...form.querySelectorAll('input, textarea')];


// one rule per field: the pattern it has to match and the messages to show
const rules = {
    name: {
        pattern: /^[A-Za-z][A-Za-z\s.'-]{2,49}$/,
        empty: 'Please enter your full name.',
        invalid: 'Use letters only (3 to 50 characters), for example Ayesha Khan.'
    },
    email: {
        pattern: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
        empty: 'Please enter your email address.',
        invalid: 'Enter a valid email address, for example name@example.com.'
    },
    phone: {
        pattern: /^(\+92|0)3\d{2}-?\d{7}$/,
        empty: 'Please enter your phone number.',
        invalid: 'Enter a Pakistani mobile number like 0300-1234567 or +923001234567.'
    },
    address: {
        pattern: /^[A-Za-z0-9\s,.#\/-]{10,120}$/,
        empty: 'Please enter your delivery address.',
        invalid: 'Enter your full address (10 to 120 characters, no special symbols).'
    }
};


// checks one field, shows or clears its error, and says whether it passed
function validateField(input) {
    const rule = rules[input.name];
    const value = input.value.trim();
    const isValid = rule.pattern.test(value);

    input.classList.toggle('is-invalid', !isValid);
    input.classList.toggle('is-valid', isValid);
    document.getElementById(`${input.name}-error`).textContent = value === '' ? rule.empty : rule.invalid;

    return isValid;
}


function renderSummary() {
    const isEmpty = cart.length === 0;

    emptyNote.hidden = !isEmpty;
    document.getElementById('placeOrderBtn').disabled = isEmpty;

    orderItems.innerHTML = cart.map(item => `
        <li>
            <span>${item.name}${item.size ? ` (${item.size})` : ''} x ${item.qty}</span>
            <span>${formatPrice(item.price * item.qty)}</span>
        </li>`).join('');

    orderTotal.textContent = formatPrice(cartTotal());
}


// check a field when the user leaves it, and keep checking while they fix it
fields.forEach(input => {
    input.addEventListener('blur', () => validateField(input));

    input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid') || input.classList.contains('is-valid')) {
            validateField(input);
        }
    });
});


function showFormError(message) {
    formError.textContent = message;
    formError.hidden = false;
}


// sends the cart and the customer details to POST /api/orders
async function placeOrder() {
    const button = document.getElementById('placeOrderBtn');
    const customer = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        address: form.elements.address.value.trim()
    };

    // only the product id, size and quantity are sent. the server looks up the prices itself
    const items = cart.map(item => ({ productId: item.id, size: item.size, qty: item.qty }));

    button.disabled = true;
    button.textContent = 'Placing order...';
    formError.hidden = true;

    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getToken()}`
            },
            body: JSON.stringify({ customer, items })
        });
        const data = await response.json();

        if (response.status === 201) {
            const count = cartCount();

            clearCart();   // the order is saved, so empty the cart

            form.hidden = true;
            orderSuccess.hidden = false;
            document.getElementById('successText').textContent =
                `Thank you, ${customer.name}! Your order of ${count} ${count === 1 ? 'item' : 'items'} ` +
                `(${formatPrice(data.order.total)}) has been placed. Order number: ${data.order.id}`;
        } else if (response.status === 401) {
            // the token is missing, wrong or has expired
            logout();
            updateAccountLink();
            loginNote.hidden = false;
            showFormError('Your session has expired. Please log in again.');
        } else {
            showFormError(data.message || 'The order could not be placed.');
        }
    } catch (error) {
        showFormError('Could not reach the server. Is it running?');
    }

    button.disabled = false;
    button.textContent = 'Place order';
}


form.addEventListener('submit', event => {
    event.preventDefault();   // we decide if the form is allowed to go through

    // map (not a loop that stops early) so that every field shows its error
    const results = fields.map(validateField);

    if (!results.every(Boolean)) {
        fields[results.indexOf(false)].focus();
        return;
    }

    if (cart.length === 0) {
        emptyNote.hidden = false;
        return;
    }

    // only logged in users can order
    if (!isLoggedIn()) {
        loginNote.hidden = false;
        loginNote.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    placeOrder();
});


// when the page opens
loginNote.hidden = isLoggedIn();

const loggedInUser = getUser();
if (loggedInUser) {
    form.elements.name.value = loggedInUser.name;
    form.elements.email.value = loggedInUser.email;
}

renderSummary();
