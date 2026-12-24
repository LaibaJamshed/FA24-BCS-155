require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');

// P = (55 mod 5) + 8 = 8 products
const products = [
    { name: 'Quarter Zip Up Sweatshirt', price: 5990, category: 'Sweatshirts', image: '/images/sweatshirt1.webp',
      description: 'A quarter-zip sweatshirt in a regular fit. Easy to layer over a T-shirt.', stock: 15 },
    { name: 'Beige Quarter Zip Sweatshirt', price: 5990, category: 'Sweatshirts', image: '/images/sweatshirt2.webp',
      description: 'A soft beige quarter-zip for cooler days.', stock: 2 },
    { name: 'Balloon Fit Jeans', price: 6990, category: 'Jeans', image: '/images/denim1.webp',
      description: 'Wide-leg balloon fit denim with a roomy shape and a tapered hem.', stock: 12 },
    { name: 'Straight Fit Carpenter Jeans', price: 7990, category: 'Jeans', image: '/images/denim3.webp',
      description: 'A versatile denim essential designed for everyday wear.', stock: 0 },
    { name: 'Casual Sneakers', price: 9990, category: 'Footwear', image: '/images/shoe3.webp',
      description: 'Easy casual sneakers that go with jeans, chinos and joggers.', stock: 8 },
    { name: 'Suede Moc-Toe Shoes', price: 10990, category: 'Footwear', image: '/images/shoe4.webp',
      description: 'Suede moc-toe shoes, smart enough for dinner and relaxed enough for the weekend.', stock: 1 },
    { name: 'Graphic T-Shirt', price: 3090, category: 'T-Shirts', image: '/images/fall1.webp',
      description: 'A graphic T-shirt for everyday wear.', stock: 20 },
    { name: 'Crew Neck T-Shirt', price: 2490, category: 'T-Shirts', image: '/images/fall4.webp',
      description: 'A wardrobe basic that works on its own or layered.', stock: 10 }
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        await Product.deleteMany({});           // remove old products, so no duplicates
        await Product.insertMany(products);

        console.log(`Seeded ${products.length} products`);
        await mongoose.disconnect();
    } catch (error) {
        console.error('Seeding failed:', error.message);
        process.exit(1);
    }
}

seed();