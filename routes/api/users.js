const express = require('express');
const { check, validationResult } = require('express-validator');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('config');
const User = require('../../models/User');

// route: POST api/users
// public access

router.post(
    '/',
    [
        check('full_name', 'Full Name is required').not().isEmpty(),
        check("email", "Valid Email is required").isEmail(),
        check("phone", "Phone is required").isMobilePhone(),
        check("password", "Strong Password is required").isStrongPassword({
            minLength: 8,
            minLowercase: 1,
            minUppercase: 1,
            minNumbers: 1,
            minSymbols: 1
        }),
    ],
    async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { full_name, email, phone, password } = req.body;

        try {
            // Checck if user exists by email or phone
            let user = await User.findOne({ $or: [{ email }, {phone }] });
            if (user) {
                return res.status(400).json({ errors: [{ msg: 'User already exists' }] });
            }

            user = new User({full_name, email, phone, password});

            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(password, salt);

            await user.save();

            const payload = {
                user: {
                    id: user.id
                }
            };

            jwt.sign(payload, config.get('jwtSecret'), { expiresIn: 3600 }, (err, token) => {
                if (err) throw err;
                    res.json({ token });
                res.json(user);
            });
            
        } catch (err) {
            console.error(err);

            res.status(500).send('Internal Server Error');
        }
    }
);

module.exports = router;
