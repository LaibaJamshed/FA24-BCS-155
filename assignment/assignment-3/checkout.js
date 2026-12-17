// checkout.js - order summary + form validation with regular expressions

const form = document.getElementById('checkoutForm');
const orderItems = document.getElementById('orderItems');
const orderTotal = document.getElementById('orderTotal');
const emptyNote = document.getElementById('checkoutEmpty');
const orderSuccess = document.getElementById('orderSuccess');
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

    const customer = form.elements.name.value.trim();
    const count = cartCount();
    const total = cartTotal();

    clearCart();
    renderSummary();

    form.hidden = true;
    orderSuccess.hidden = false;
    document.getElementById('successText').textContent =
        `Thank you, ${customer}! Your order of ${count} ${count === 1 ? 'item' : 'items'} (${formatPrice(total)}) has been placed.`;
});


renderSummary();
