const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ChatSchema = new Schema({
	chat_name: {
		type: String,
		required: true,
	},
	users: [
		{
			id: {
				type: String,
				required: true
			},
			user_name: {
				type: String,
				required: true,
			}
		}
	],
	banned_users: [
		{
			id: {
				type: String,
				required: true
			},
			user_name: {
				type: String,
				required: true
			}
		}
	],
	chat_admin: {
		type: String,
		required: true,
	},
	livestream_url: {
		type: String,
		required: true
	},
	chat_description: {
		type: String,
	},
	publicity: {
		type: Boolean,
		required: true,
	},
	date: {
		type: Date,
		default: Date.now,
	},
});

module.exports = Chat = mongoose.model("chat", ChatSchema);
