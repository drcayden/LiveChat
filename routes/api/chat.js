const express = require("express");
const { check, validationResult } = require("express-validator");
const router = express.Router();
const auth = require("../../middleware/auth");
const Chat = require("../../models/Chat");
const User = require("../../models/User");

// route: POST api/chat
// Private access

router.post(
	"/",
	auth,
	[
		check("chat_name", "Chat Name invalid or not found").notEmpty(),
		check("publicity", "Publicity invalid not found").isBoolean(),
		check("livestream_url", "Live stream url invalid or not found").isURL(),
	],
	async (req, res) => {
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const chat_admin_id = req.user.id;
		const chat_admin_user = await User.findById(chat_admin_id);
		
		if (!chat_admin_user) {
			return res.status(404).json({ errors: [{ msg: "Chat admin not found. This should not happen." }] });
		}
		
		const users = [{id: chat_admin_id, user_name: chat_admin_user.full_name}];
		
		const { chat_name, chat_description, publicity, livestream_url } = req.body;

		try {

			let chat = new Chat({
				chat_admin: chat_admin_id,
				chat_name,
				chat_description,
				users,
				livestream_url,
				publicity,
			});

			await chat.save();

			return res.status(200).json({ chat });
		} catch (err) {
			console.error(err);
			return res
				.status(500)
				.json({ errors: [{ msg: "Internal Server Error" }] });
			}
	}
	);


// Add a user to a chat
// route: PUT api/chat/:chatID/addUser
// Private access
router.put(
	"/:chatId/addUser",
	auth,
	[check("new_user", "User must be provided").notEmpty()],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const chatId = req.params.chatId;
		
		const { new_user } = req.body;

		try {
			let user = await User.findById(new_user);
			if (!user) {
				return res.status(404).json({errors: [{msg: "User requested not found"}]})
			}

			let chat = await Chat.findOne({ _id: chatId, banned_users: {$not: {$elemMatch: {id: req.user.id}}}});
			if (!chat) {
				return res.status(404).json({ errors: [{ msg: "Chat not found" }] });
			}

			let hasUser = false;
			chat.users.forEach((userIndex) => {
				if (userIndex.id.toString() === new_user) {
					hasUser = true;
				}
			});

			if (hasUser) {
				return res.status(400).json({
					errors: [{ msg: "One or more users are already in chat" }],
				})
			}
			// Add the users to the chat by extending the array
			chat.users = [...chat.users, {id: new_user, user_name: user.full_name}];

			await chat.save();

			return res.status(200).json({ chat });
		} catch (err) {
			console.error(err);
			return res
				.status(500)
				.json({ errors: [{ msg: "Internal Server Error" }] });
		}
	}
);

// route: PUT /api/chat/:chatID/removeUser
// Remove a user from a chat
// Private access

router.put(
	"/:chatId/removeUser",
	auth,
	[check("selectedUser", "User not provided").notEmpty()],
	async (req, res) => {
		const errors = validationResult(req);

		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const chatId = req.params.chatId;

		const { selectedUser } = req.body;

		try {
			let chat = await Chat.findById(chatId);

			if (!chat) {
				return res.status(404).json({ errors: [{ msg: "Chat Not Found" }] });
			}

			if (chat.chat_admin.toString() !== req.user.id) {
				return res.status(401).json({ errors: [{ msg: "Unauthorized" }] });
			}

			if (!chat.users.includes(selectedUser)) {
				return res.status(400).json({ errors: [{ msg: "User not in chat" }] });
			}

			// if the user we are trying to delete is the admin of the chat, we delete the chat
			if (selectedUser === chat.chat_admin.toString()) {
				await chat.remove();

				return res.status(200).json({ msg: "Chat deleted" });
			}

			// Remove the users from the chat
			chat.users = chat.users.filter(
				(user) => user.id.toString() !== selectedUser
			);

			// If the chat is empty, delete it
			if (chat.users.length === 0) {
				await chat.remove();

				return res.status(200).json({ msg: "Chat deleted" });
			}

			await chat.save();

			return res.status(200).json({ chat });
		} catch (err) {
			console.error(err);
			return res
				.status(500)
				.json({ errors: [{ msg: "Internal Server Error" }] });
		}
	}
);

// Ban a user from a Chat
// route: PUT api/chat/:chatID/banUser
// Private access

router.put(
	"/:chatId/banUser",
	auth,
	[check("ban_user", "User must be provided").notEmpty()],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return res.status(400).json({ errors: errors.array() });
		}

		const chatId = req.params.chatId;
		
		const { ban_user } = req.body;

		try {
			let user = await User.findById(ban_user);
			if (!user) {
				return res.status(404).json({errors: [{ msg: "User requested not found" }]});
			}

			let chat = await Chat.findById(chatId);
			if (!chat) {
				return res.status(404).json({ errors: [{ msg: "Chat not found" }] });
			}

			if (chat.chat_admin !== req.user.id) {
				return res.status(401).json({ errors: [{ msg: "User attempting to ban is not authorized as an admin user" }]});
			}

			if (chat.chat_admin === ban_user) {
				return res.status(400).json({ errors: [{ msg: "The admin attempted to ban themselves, however is it disallowed." }] })
			}

			chat.users = chat.users.filter(
				(user) => user.id !== ban_user
			);
				
				
			let hasUser = false;
			chat.banned_users.forEach((userIndex) => {
				if (userIndex.id.toString() === ban_user) {
					hasUser = true;
				}
			});

			if (hasUser) {
				return res.status(400).json({
					errors: [{ msg: "User already banned"}],
				})
			}

			// Add the users to the chat by extending the array
			chat.banned_users = [...chat.banned_users, {id: ban_user, user_name: user.full_name}];

			await chat.save();

			return res.status(200).json({ chat });
		} catch (err) {
			console.error(err);
			return res
				.status(500)
				.json({ errors: [{ msg: "Internal Server Error" }] });
		}
	}
);

// @route: GET /api/chat
// Get all chats for current user
// Private access

router.get("/", auth, async (req, res) => {
	const currentUser = req.user.id;

	try {
		const chats = await Chat.find({ users: { $elemMatch: { id: currentUser } } });
		return res.status(200).json({ chats });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ errors: [{ msg: "Internal Server Error" }] });
	}
});

// @route: GET /api/chat/public
// Get all public chats that are not the users chats
// Private access
router.get("/public", auth, async (req, res) => {
	const currentUser = req.user.id;

	try {
		let chats = await Chat.find({publicity: true, users: {$not: {$elemMatch: {id: currentUser}}}, banned_users: {$not: {$elemMatch: {id: req.user.id}}}});		

		return res.status(200).json({ chats });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ errors: [{ msg: "Internal Server Error" }] });
	}
});

// @route: GET /api/chat/search/:chatName
// Private access
// Search for a chat

router.get("/search/:chatName", auth, async (req, res) => {
	const chatName = req.params.chatName;

	try {
		let chats = await Chat.find({
			chat_name: { $regex: chatName, $options: "i" },
			banned_users: {$not: {$elemMatch: {id: req.user.id}}}
		});

		if (chats.length === 0) {
			return res.status(404).json({ errors: [{ msg: "No chats found" }] });
		}

		return res.status(200).json({ chats });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ errors: [{ msg: "Internal Server Error" }] });
	}
});

// @route: GET /api/chat/:chatId
// Private access
// Get chat for a given _id

router.get("/:chatId", auth, async (req, res) => {
	const currentUser = req.user.id;
	const chatId = req.params.chatId;

	try {
		// let chat = await Chat.findOne({ _id: chatId	})
		// find chat where user is not in banned users array
		let chat = await Chat.findOne({ _id: chatId, banned_users: {$not: {$elemMatch: {id: currentUser}}}})
		if (!chat) {
			return res.status(404).json({ errors: [{ msg: "Chat not found or user may be banned. " }] });
		}
		
		return res.status(200).json({ chat });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ errors: [{ msg: "Internal Server Error" }] });
	}
});

// @route PATCH promote a user from a chat.
router.patch("/:chatId/promote/:userId", auth, async (req, res) => {
	const currentUser = req.user.id;
	const chatId = req.params.chatId;
	const userId = req.params.userId;

	try {
		let chat = await Chat.findOne({ _id: chatId	})
		if (!chat) {
			return res.status(404).json({ errors: [{ msg: "Chat not found" }]});
		}

		if (chat.chat_admin !== currentUser) {
			return res.status(401).json({ errors: [{ msg: "User attempting to promote is not authorized as an admin user" }]});
		}

		chat.chat_admin = userId;

		await chat.save();
		
		return res.status(200).json({ chat });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ errors: [{ msg: "Internal Server Error" }] });
	}
});

module.exports = router;
router.get("/:chatId", auth, async (req, res) => {
	const currentUser = req.user.id;
	const chatId = req.params.chatId;

	try {
		// let chat = await Chat.findOne({ _id: chatId	})
		// find chat where user is not in banned users array
		let chat = await Chat.findOne({ _id: chatId, banned_users: {$not: {$elemMatch: {id: currentUser}}}})
		if (!chat) {
			return res.status(404).json({ errors: [{ msg: "Chat not found or user may be banned. " }] });
		}
		
		return res.status(200).json({ chat });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ errors: [{ msg: "Internal Server Error" }] });
	}
});
router.get("/:chatId", auth, async (req, res) => {
	const currentUser = req.user.id;
	const chatId = req.params.chatId;

	try {
		// let chat = await Chat.findOne({ _id: chatId	})
		// find chat where user is not in banned users array
		let chat = await Chat.findOne({ _id: chatId, banned_users: {$not: {$elemMatch: {id: currentUser}}}})
		if (!chat) {
			return res.status(404).json({ errors: [{ msg: "Chat not found or user may be banned. " }] });
		}
		
		return res.status(200).json({ chat });
	} catch (err) {
		console.error(err);
		return res.status(500).json({ errors: [{ msg: "Internal Server Error" }] });
	}
});
