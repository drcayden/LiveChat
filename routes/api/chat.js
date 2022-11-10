const express = require('express');
const { check, validationResult } = require('express-validator');
const router = express.Router();
const auth = require('../../middleware/auth');
const Chat = require('../../models/Chat');

// route: POST api/chat
// Private access

router.post(
    '/',
    auth,
    async (req, res) => {
        const chat_admin = req.user.id;

        if (!chat_admin) {
            return res.status(400).json({ errors: [{ msg: "Bad request" }] });
        }

        const { chat_name, publicity } = req.body;

        try {
            let chat = new Chat({ chat_name, chat_admin, publicity });
            await chat.save();
            return res.status(200).json({ chat });
        } catch (err) {
            return res.status(400).json({ errors: [{ msg: "Bad request" }] });
        }
    }
);

module.exports = router;
