// pages.js - the routes of the website

const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

// personal numbers for roll number 155 (N = 55)
const PER_PAGE = (55 % 4) + 4;     // S = 7
const LOW_STOCK = (55 % 6) + 2;    // L = 3

// the allowed values of ?sort= and what each one means for MongoDB
const SORTS = {
    newest: { createdAt: -1, _id: -1 },
    price_asc: { price: 1, _id: 1 },
    price_desc: { price: -1, _id: 1 }
};

// puts a \ before every character that has a special meaning in a regular expression
function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}


// GET /?q=&category=&sort=&page=
router.get('/', async (req, res, next) => {
    try {
        // ?q=a&q=b gives an array, so only accept strings
        const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
        const category = typeof req.query.category === 'string' ? req.query.category : '';
        const sort = Object.keys(SORTS).includes(req.query.sort) ? req.query.sort : 'newest';

        const filter = {};
        if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
        if (category) filter.category = category;

        const total = await Product.countDocuments(filter);          // Y
        const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

        // a bad page number falls back to a valid one
        let page = Number(req.query.page);
        if (!Number.isInteger(page) || page < 1) page = 1;
        if (page > totalPages) page = totalPages;

        const products = await Product.find(filter)
            .sort(SORTS[sort])
            .skip((page - 1) * PER_PAGE)
            .limit(PER_PAGE)
            .lean();

        const categories = await Product.distinct('category');
        const totalInShop = await Product.countDocuments();

        // builds a page link that keeps q, category and sort
        const pageLink = number => '/?' + new URLSearchParams({ q, category, sort, page: number }) + '#shop';

        res.render('index', {
            title: 'Outfitters | Home', page: 'home', scripts: ['products.js'],
            products, categories, total, totalInShop, totalPages, pageLink,
            currentPage: page, q, category, sort, lowStock: LOW_STOCK
        });
    } catch (error) {
        next(error);
    }
});


// GET /products/:id
router.get('/products/:id', async (req, res, next) => {
    try {
        const { id } = req.params;

        // check the id first, so an id like "abc" does not cause a Mongoose error
        const product = mongoose.isValidObjectId(id) ? await Product.findById(id).lean() : null;

        if (!product) {
            return res.status(404).render('message', {
                title: 'Product not found | Outfitters', page: 'message', scripts: [],
                message: 'Product not found.'
            });
        }

        res.render('product', {
            title: `${product.name} | Outfitters`, page: 'product', scripts: ['products.js'],
            product, lowStock: LOW_STOCK
        });
    } catch (error) {
        next(error);
    }
});


router.get('/cart', (req, res) => {
    res.render('cart', { title: 'Your Cart | Outfitters', page: 'cart', scripts: ['cart-page.js'] });
});

module.exports = router;