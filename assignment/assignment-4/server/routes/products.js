const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// GET /api/products  -> all products
router.get('/', async (req, res, next) => {
    try {
        const products = await Product.find().sort('_id').select('-_id -__v');
        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
});

// GET /api/products/:id  -> one product, for example /api/products/denim-4
router.get('/:id', async (req, res, next) => {
    try {
        const product = await Product.findOne({ id: req.params.id }).select('-_id -__v');

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.status(200).json(product);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
