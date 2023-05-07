// import { Chatroom } from "./realtime/Chatroom.js";
// import { User } from "./realtime/User.js";

console.log("Server starting");

const express = require("express");
const connectDB = require("./config/db");

// Start the app instance
const app = express();

// Connect to MongoDB
connectDB();

// Set a response for '/'
app.get("/", (req, res) =>
	res
		.status(200)
		.send(
			'<!doctype html><html><head><meta charset="utf-8" /></head><body>API Server Running <p><a href="/towebsite">Go to Website</a></p></body></html>'
		)
);
// Set a response for '/tofrontpage'
app.get("/towebsite", (req, res) =>
	res
		.setHeader("Location", "http://127.0.0.1:3000/")
		.status(301)
		.send(
			'<!doctype html><head><meta charset="utf-8" /></head><html><body>Wait...</body></html>'
		)
);

// Add a new middleware to the web server
app.use(express.json({ extended: false }));

// Define Routes
app.use("/api/users", require("./routes/api/users"));
app.use("/api/auth", require("./routes/api/auth"));
app.use("/api/chat", require("./routes/api/chat"));
app.use("/api/message", require("./routes/api/message"));

// Set the port of the api server
const PORT = process.env.PORT || 5000;

// Start listening for requests
const server = app.listen(PORT, () =>
	console.log(`Server started on port ${PORT}`)
);

// Key: roomKey, Value: Socket room
// const rooms = {};

// rooms[id] = new Chatroom(parameters);

console.log("Server started");

// Instructions:
// 1. Copy over client code
// 2. Try to get connection to work.
