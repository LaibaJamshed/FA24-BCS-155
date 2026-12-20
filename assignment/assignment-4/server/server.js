// server.js - starts the Express server and connects to MongoDB

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const logger = require('./middleware/logger');
const productRoutes = require('./routes/products');
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/orders');
const Product = require('./models/Product');

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/outfitters';

if (!process.env.JWT_SECRET) {
    console.log('JWT_SECRET is missing. Make sure the .env file is in the server folder.');
    process.exit(1);
}

const app = express();


// middleware (runs on every request, in this order)
app.use(cors());           // lets the frontend (Live Server, port 5500) call this API
app.use(express.json());   // turns a JSON request body into req.body
app.use(logger);           // our own middleware, prints every request


// routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);


// nothing above matched, so the route does not exist
app.use((req, res) => {
    res.status(404).json({ message: 'Route not found' });
});

// error handler: gets every error that a route passes on with next(error)
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'The request body is not valid JSON' });
    }

    console.error(err);
    res.status(500).json({ message: 'Something went wrong on the server' });
});


async function start() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB');

        const count = await Product.countDocuments();
        if (count === 0) {
            console.log('The products collection is empty. Run:  npm run seed');
        }

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log('Could not connect to MongoDB. Is it running?');
        console.log(error.message);
    }
}

start();
