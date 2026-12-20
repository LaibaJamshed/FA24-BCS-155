// register.js - the register page (checks the form, then calls POST /api/auth/register)

const registerForm = document.getElementById('registerForm');
const registerError = document.getElementById('registerError');
const registerBtn = document.getElementById('registerBtn');
const fields = [...registerForm.querySelectorAll('input')];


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
    password: {
        pattern: /^.{6,}$/,
        empty: 'Please choose a password.',
        invalid: 'The password must be at least 6 characters long.'
    },
    confirm: {
        empty: 'Please type the password again.',
        invalid: 'The two passwords do not match.'
    }
};


function validateField(input) {
    const rule = rules[input.name];
    const value = input.name === 'name' || input.name === 'email' ? input.value.trim() : input.value;
    let isValid;

    if (input.name === 'confirm') {
        isValid = value !== '' && value === registerForm.elements.password.value;
    } else {
        isValid = rule.pattern.test(value);
    }

    input.classList.toggle('is-invalid', !isValid);
    input.classList.toggle('is-valid', isValid);
    document.getElementById(`${input.name}-error`).textContent = value === '' ? rule.empty : rule.invalid;

    return isValid;
}


fields.forEach(input => {
    input.addEventListener('blur', () => validateField(input));

    input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid') || input.classList.contains('is-valid')) {
            validateField(input);
        }
    });
});


registerForm.addEventListener('submit', async event => {
    event.preventDefault();
    registerError.hidden = true;

    const results = fields.map(validateField);

    if (!results.every(Boolean)) {
        fields[results.indexOf(false)].focus();
        return;
    }

    registerBtn.disabled = true;
    registerBtn.textContent = 'Creating account...';

    try {
        // POST /api/auth/register
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: registerForm.elements.name.value.trim(),
                email: registerForm.elements.email.value.trim(),
                password: registerForm.elements.password.value
            })
        });
        const data = await response.json();

        if (response.status === 201) {
            window.location.href = 'login.html?registered=1';
            return;
        }

        // 400 (bad data) or 409 (email already used)
        registerError.textContent = data.message || 'Could not create the account.';
        registerError.hidden = false;
    } catch (error) {
        registerError.textContent = 'Could not reach the server. Is it running?';
        registerError.hidden = false;
    }

    registerBtn.disabled = false;
    registerBtn.textContent = 'Register';
});
