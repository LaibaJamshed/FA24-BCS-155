// api.js - the API address and the login helpers (used on every page)

// the pages and the API come from the same Express server, so a short path is enough
const API_URL = '/api';

// the login is remembered in localStorage: the token from the server and the user's details
function saveLogin(token, user) {
    localStorage.setItem('outfitters-token', token);
    localStorage.setItem('outfitters-user', JSON.stringify(user));
}

function getToken() {
    return localStorage.getItem('outfitters-token');
}

function getUser() {
    try {
        return JSON.parse(localStorage.getItem('outfitters-user'));
    } catch (error) {
        return null;
    }
}

function isLoggedIn() {
    return getToken() !== null;
}

function logout() {
    localStorage.removeItem('outfitters-token');
    localStorage.removeItem('outfitters-user');
}


// shows the first name next to the account icon when someone is logged in
function updateAccountLink() {
    const link = document.getElementById('accountLink');
    const nameBox = document.getElementById('accountName');
    const user = getUser();

    if (nameBox) {
        nameBox.textContent = user ? user.name.split(' ')[0] : '';
    }

    if (link) {
        link.setAttribute('aria-label', user ? `Account, logged in as ${user.name}` : 'Log in');
    }
}

updateAccountLink();
