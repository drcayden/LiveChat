const express = require("express");
const { check, validationResult } = require("express-validator");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("config");
const User = require("../../models/User");
const auth = require("../../middleware/auth");
const Chat = require("../../models/Chat");
const Message = require("../../models/Message");

// Make a MESSAGE request.
// route: POST api/message/
// Private access
router.post(
	"/",
	auth,
	[
		check("content", "Message content does not exist.").exists(),
		check("parent_chat", "Parent chat is not provided.").exists(),
	],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const sender = req.user.id;
		const sender_name = req.user.full_name;

		const { content, parent_chat } = req.body;

		try {
			// Get the chat
			const chat = await Chat.findById(parent_chat);
			if (!chat) {
				return res.status(404).json({ errors: [{ msg: "Chat not found" }] });
			}
			const message = new Message({
				sender,
				sender_name,
				content,
				parent_chat,
			});
			await message.save();

			return res.status(200).json({ message });
		} catch (err) {
			console.error(err);
			return res
				.status(500)
				.json({ errors: [{ msg: "Internal Server Error" }] });
		}
	}
);

// Get all messages in a chat
// route: GET api/message/:chatID/
// Private access
router.get("/:chatId", auth, async (req, res) => {
	try {
		// Get the chat
		const chat = await Chat.findById(req.params.chatId);
		if (!chat) {
			return res.status(404).json({ errors: [{ msg: "Chat not found" }] });
		}

		const messages = await Message.find({ parent_chat: req.params.chatId });

		res.status(200).json(messages);
	} catch (err) {
		console.error(err);
		return res.status(500).json({ errors: [{ msg: "Internal Server Error" }] });
	}
});

module.exports = router;
