const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },   // readable id, for example "denim-4"
    name: { type: String, required: true },
    fit: String,
    price: { type: Number, required: true },
    section: String,
    category: String,
    image: String,
    alt: String,
    colours: [String],
    sizes: [String],
    description: String
});

module.exports = mongoose.model('Product', productSchema);
