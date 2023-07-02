const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const MessageSchema = new Schema({
	parent_chat: {
		type: Schema.Types.ObjectId,
		ref: "chat",
		required: true,
	},
	sender: {
		type: Schema.Types.ObjectId,
		ref: "user",
		required: true,
	},
	sender_name: {
		type: String,
		required: true,
	},
	content: {
		type: String,
		required: true,
		maxlength: 500,
		trim: true,
	},
	date: {
		type: Date,
		default: Date.now,
	},
});

module.exports = Message = mongoose.model("message", MessageSchema);
