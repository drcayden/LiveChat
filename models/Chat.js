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
	chat_admin: {
		type: Schema.Types.ObjectId,
		ref: "user",
		required: true,
	},
	livestream_url: {
		type: String,
	},
	// latest_message: {
	// 	type: Schema.Types.ObjectId,
	// 	ref: "message",
	// },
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
