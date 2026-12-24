const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    // which user placed the order
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    customer: {
        name: String,
        email: String,
        phone: String,
        address: String
    },

    items: [{
        productId: String,
        name: String,
        price: Number,
        size: String,
        qty: Number
    }],

    total: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
