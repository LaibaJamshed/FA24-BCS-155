// admin.js - every route here starts with /admin

const express = require('express');
const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();

// the values that header.ejs and footer.ejs need
const pageData = title => ({ title, page: 'admin', scripts: [] });


// GET /admin/login
router.get('/login', (req, res) => {
    res.render('admin/login', { ...pageData('Admin login | Outfitters'), errors: req.flash('error') });
});

// POST /admin/login
router.post('/login', (req, res) => {
    const { password } = req.body;

    if (password && password === process.env.ADMIN_PASSWORD) {
        req.session.isAdmin = true;
        return res.redirect('/admin/products');
    }

    res.status(401).render('admin/login', { ...pageData('Admin login | Outfitters'), errors: ['Wrong password'] });
});


// every route below this line needs a logged in admin
router.use(requireAdmin);


// GET /admin/products  (the product table is added in Task 6)
router.get('/products', (req, res) => {
    res.render('admin/products', pageData('Admin products | Outfitters'));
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