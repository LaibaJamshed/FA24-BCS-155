const express = require('express');
const Product = require('../models/Product');
const Order = require('../models/Order');
const requireLogin = require('../middleware/auth');

const router = express.Router();


// POST /api/orders  -> place an order (only for logged in users)
router.post('/', requireLogin, async (req, res, next) => {
    try {
        const { items, customer } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ message: 'Your cart is empty' });
        }

        const details = customer ? [customer.name, customer.email, customer.phone, customer.address] : [];
        const detailsOk = details.length === 4 && details.every(d => typeof d === 'string' && d.trim() !== '');

        if (!detailsOk) {
            return res.status(400).json({ message: 'Name, email, phone and address are required' });
        }

        // build the order lines. the price comes from OUR database, not from the browser,
        // so nobody can change a price by editing the request
        const orderItems = [];
        let total = 0;

        for (const item of items) {
            const qty = Number(item.qty);

            if (typeof item.productId !== 'string' || !Number.isInteger(qty) || qty < 1 || qty > 10) {
                return res.status(400).json({ message: 'Each item needs a product id and a quantity from 1 to 10' });
            }

            const product = await Product.findOne({ id: item.productId });

            if (!product) {
                return res.status(404).json({ message: `Product not found: ${item.productId}` });
            }

            orderItems.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                size: typeof item.size === 'string' ? item.size : '',
                qty: qty
            });

            total += product.price * qty;
        }

        // req.user was filled in by requireLogin, so the order belongs to the logged in user
        const order = await Order.create({
            user: req.user.id,
            customer: {
                name: customer.name.trim(),
                email: customer.email.trim(),
                phone: customer.phone.trim(),
                address: customer.address.trim()
            },
            items: orderItems,
            total: total
        });

        res.status(201).json({
            message: 'Order placed',
            order: { id: order._id, total: order.total, createdAt: order.createdAt }
        });
    } catch (error) {
        next(error);
    }
});


// GET /api/orders  -> the orders of the logged in user
router.get('/', requireLogin, async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 }).select('-__v');
        res.status(200).json(orders);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
