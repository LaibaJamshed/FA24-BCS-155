// login.js - the login page

const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const loginBtn = document.getElementById('loginBtn');
const loggedInBox = document.getElementById('loggedInBox');
const params = new URLSearchParams(window.location.search);


// where to go after logging in, for example login.html?next=checkout.html
function getNextPage() {
    const page = params.get('next');

    // only our own pages are allowed, so nobody can send the user to another website
    return page && /^[a-z-]+\.html$/.test(page) ? page : 'index.html';
}

function showError(message) {
    loginError.textContent = message;
    loginError.hidden = false;
}


// already logged in: show who, with a logout button
if (isLoggedIn()) {
    loginForm.hidden = true;
    loggedInBox.hidden = false;
    document.getElementById('loggedInText').textContent = `You are logged in as ${getUser().name}.`;
}

document.getElementById('logoutBtn').addEventListener('click', () => {
    logout();
    window.location.reload();
});

// coming from the register page
document.getElementById('registeredNote').hidden = params.get('registered') !== '1';


loginForm.addEventListener('submit', async event => {
    event.preventDefault();
    loginError.hidden = true;

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) {
        showError('Please enter your email and password.');
        return;
    }

    loginBtn.disabled = true;
    loginBtn.textContent = 'Logging in...';

    try {
        // POST /api/auth/login
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();

        if (response.ok) {
            saveLogin(data.token, data.user);
            window.location.href = getNextPage();
            return;
        }

        showError(data.message || 'Login failed.');
    } catch (error) {
        showError('Could not reach the server. Is it running?');
    }

    loginBtn.disabled = false;
    loginBtn.textContent = 'Log in';
});
