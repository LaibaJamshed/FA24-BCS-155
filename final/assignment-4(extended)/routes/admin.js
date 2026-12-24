// admin.js - every route here starts with /admin

const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();

// the values that header.ejs and footer.ejs need
const pageData = title => ({ title: `${title} | Outfitters`, page: 'admin', scripts: [] });


// GET /admin/login
router.get('/login', (req, res) => {
    res.render('admin/login', { ...pageData('Admin login'), errors: req.flash('error') });
});

// POST /admin/login
router.post('/login', (req, res) => {
    const { password } = req.body;

    if (password && password === process.env.ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        return res.redirect('/admin/products');
    }

    res.status(401).render('admin/login', { ...pageData('Admin login'), errors: ['Wrong password'] });
});


// every route below this line needs a logged in admin
router.use(requireAdmin);


// takes only the fields we expect from the form
function readForm(body) {
    const { name, price, category, image, description, stock } = body;

    // an empty stock box means the default, 10
    return { name, price, category, image, description, stock: stock === '' ? 10 : stock };
}

// turns a Mongoose error into a list of messages for the form
function errorMessages(error) {
    const list = error.name === 'ValidationError' ? Object.values(error.errors) : [error];

    return list.map(item => item.name === 'CastError' ? `${item.path} must be a number` : item.message);
}

const isFormError = error => error.name === 'ValidationError' || error.name === 'CastError';

// shows the add / edit form
function showForm(res, { status = 200, heading, action, product, errors = [] }) {
    res.status(status).render('admin/form', {
        ...pageData(heading), heading, action, product, errors,
        categories: Product.schema.path('category').enumValues
    });
}

function notFound(res) {
    res.status(404).render('message', { ...pageData('Product not found'), message: 'Product not found.' });
}


// GET /admin/products  -> the table of all products
router.get('/products', async (req, res, next) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 }).lean();
        res.render('admin/products', { ...pageData('Admin products'), products, messages: req.flash('success') });
    } catch (error) {
        next(error);
    }
});

// GET /admin/products/new  -> empty form
router.get('/products/new', (req, res) => {
    showForm(res, { heading: 'Add product', action: '/admin/products', product: { stock: 10 } });
});

// POST /admin/products  -> create
router.post('/products', async (req, res, next) => {
    try {
        await Product.create(readForm(req.body));

        req.flash('success', 'Product created');
        res.redirect('/admin/products');          // post/redirect/get
    } catch (error) {
        if (!isFormError(error)) {
            return next(error);
        }

        showForm(res, {
            status: 422, heading: 'Add product', action: '/admin/products',
            product: req.body, errors: errorMessages(error)
        });
    }
});

// GET /admin/products/:id/edit  -> filled form
router.get('/products/:id/edit', async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = mongoose.isValidObjectId(id) ? await Product.findById(id).lean() : null;

        if (!product) {
            return notFound(res);
        }

        showForm(res, { heading: 'Edit product', action: `/admin/products/${id}`, product });
    } catch (error) {
        next(error);
    }
});

// POST /admin/products/:id  -> update
router.post('/products/:id', async (req, res, next) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        return notFound(res);
    }

    try {
        const product = await Product.findByIdAndUpdate(id, readForm(req.body), { runValidators: true });

        if (!product) {
            return notFound(res);
        }

        req.flash('success', 'Product updated');
        res.redirect('/admin/products');
    } catch (error) {
        if (!isFormError(error)) {
            return next(error);
        }

        showForm(res, {
            status: 422, heading: 'Edit product', action: `/admin/products/${id}`,
            product: req.body, errors: errorMessages(error)
        });
    }
});

// POST /admin/products/:id/delete
router.post('/products/:id/delete', async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = mongoose.isValidObjectId(id) ? await Product.findByIdAndDelete(id) : null;

        if (!product) {
            return notFound(res);
        }

        req.flash('success', 'Product deleted');
        res.redirect('/admin/products');
    } catch (error) {
        next(error);
    }
});

// POST /admin/logout  -> destroys the session on the server
router.post('/logout', (req, res, next) => {
    req.session.destroy(error => {
        if (error) {
            return next(error);
        }

        res.clearCookie('connect.sid');
        res.redirect('/admin/login');
    });
});

module.exports = router;