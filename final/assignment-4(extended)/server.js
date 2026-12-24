// app.js - starts the Express server and connects to MongoDB

require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');

const logger = require('./middleware/logger');
const pageRoutes = require('./routes/pages');
const adminRoutes = require('./routes/admin');

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

if (!process.env.SESSION_SECRET || !process.env.ADMIN_PASSWORD) {
    console.error('SESSION_SECRET or ADMIN_PASSWORD is missing in the .env file');
    process.exit(1);
}

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: false }));   // reads form data into req.body
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true }
}));
app.use(flash());

// makes isAdmin available in every view
app.use((req, res, next) => {
    res.locals.isAdmin = req.session.isAdmin === true;
    next();
});

app.use('/', pageRoutes);
app.use('/admin', adminRoutes);

// catch-all: unknown URL
app.use((req, res) => {
    res.status(404).render('message', {
        title: 'Not found | Outfitters', page: 'message', scripts: [],
        message: 'Sorry, that page does not exist.'
    });
});

// error handler (four parameters, registered last): log here, show the visitor a general message
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('message', {
        title: 'Error | Outfitters', page: 'message', scripts: [],
        message: 'Something went wrong. Please try again.'
    });
});

async function start() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');
        app.listen(PORT, () => console.log(`Open the website at http://localhost:${PORT}`));
    } catch (error) {
        console.error('Could not connect to MongoDB:', error.message);
        process.exit(1);
    }
}

start();