// lets the request through only if the admin has logged in
function requireAdmin(req, res, next) {
    if (req.session.isAdmin) {
        return next();
    }

    req.flash('error', 'Please log in first');
    res.redirect('/admin/login');
}

module.exports = requireAdmin;