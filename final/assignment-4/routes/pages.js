// pages.js - the routes that show the website (EJS templates in the views folder)

const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// GET /  -> home page, with the products from the database
router.get('/', async (req, res, next) => {
    try {
        const products = await Product.find().sort('_id').lean();
        res.render('index', { title: 'Outfitters | Home', page: 'home', scripts: ['products.js'], products });
    } catch (error) {
        next(error);
    }
});

// GET /product/:id  -> one product, for example /product/denim-4
router.get('/product/:id', async (req, res, next) => {
    try {
        const product = await Product.findOne({ id: req.params.id }).lean();

        if (!product) {
            return res.status(404).render('message', {
                title: 'Not found | Outfitters', page: 'message', scripts: [],
                message: 'Sorry, we could not find that product.'
            });
        }

        res.render('product', { title: `${product.name} | Outfitters`, page: 'product', scripts: ['products.js'], product });
    } catch (error) {
        next(error);
    }
});

// these pages are filled in by their own script in the browser,
// because the cart and the login are kept in localStorage
const simplePages = [
    { path: '/cart', view: 'cart', title: 'Your Cart | Outfitters', script: 'cart-page.js' },
    { path: '/checkout', view: 'checkout', title: 'Checkout | Outfitters', script: 'checkout.js' },
    { path: '/login', view: 'login', title: 'Log in | Outfitters', script: 'login.js' },
    { path: '/register', view: 'register', title: 'Register | Outfitters', script: 'register.js' }
];

simplePages.forEach(({ path, view, title, script }) => {
    router.get(path, (req, res) => {
        res.render(view, { title, page: view, scripts: [script] });
    });
});

module.exports = router;
