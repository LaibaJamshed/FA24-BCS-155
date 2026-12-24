const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, enum: ['Sweatshirts', 'Jeans', 'Footwear', 'T-Shirts'] },
    image: { type: String },
    description: { type: String },
    stock: { type: Number, min: 0, default: 10 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);