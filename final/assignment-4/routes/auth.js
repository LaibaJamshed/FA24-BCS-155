const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;


// POST /api/auth/register
router.post('/register', async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        // 1. check what the user sent
        if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string'
            || !name.trim() || !email || !password) {
            return res.status(400).json({ message: 'Name, email and password are required' });
        }

        if (!emailPattern.test(email)) {
            return res.status(400).json({ message: 'Please enter a valid email address' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        // 2. is this email already registered?
        const existingUser = await User.findOne({ email: email.toLowerCase() });

        if (existingUser) {
            return res.status(409).json({ message: 'An account with this email already exists' });
        }

        // 3. hash the password. we only ever save the hash
        const passwordHash = await bcrypt.hash(password, 10);

        // 4. save the user
        await User.create({ name: name.trim(), email: email.toLowerCase(), passwordHash });

        res.status(201).json({ message: 'Account created. You can log in now.' });
    } catch (error) {
        next(error);
    }
});


// POST /api/auth/login
router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email: email.toLowerCase() });

        // same message for a wrong email and a wrong password, so nobody can find out which emails exist
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // compares the typed password with the saved hash
        const passwordMatches = await bcrypt.compare(password, user.passwordHash);

        if (!passwordMatches) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // the token is the "ticket" the frontend shows on later requests
        const token = jwt.sign(
            { id: user._id, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        res.status(200).json({
            message: 'Logged in',
            token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
