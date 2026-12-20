// seed.js - run once with  npm run seed
// copies the products from seedProducts.json (the old products.json) into MongoDB

require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');
const products = require('./seedProducts.json');

async function seed() {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/outfitters');

    await Product.deleteMany({});          // start clean, so running it twice is fine
    await Product.insertMany(products);

    console.log(`Done: ${products.length} products saved in the database`);
    await mongoose.disconnect();
}

seed().catch(error => {
    console.log('Seeding failed:', error.message);
    process.exit(1);
});
