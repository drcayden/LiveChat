// import { Chatroom } from "./realtime/Chatroom.js";
// import { User } from "./realtime/User.js";

console.log("Server starting");

const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const config = require("config");

// Start the app instance
const app = express();

// Connect to MongoDB
connectDB();

// Set a response for '/'
app.get("/", (req, res) =>
	res.status(200).send(
		'<!DOCTYPE html>\
			<html>\
				<head>\
					<meta charset="utf-8" />\
				</head>\
				<body>\
					API Server Running\
					<p>\
						<a href="/towebsite">Go to Website</a>\
					</p>\
				</body>\
			</html>'
	)
);
// Set a response for '/tofrontpage'
app.get("/towebsite", (req, res) =>
	res.setHeader("Location", "http://127.0.0.1:3000/").status(301).send(
		'<!doctype html>\
			<html>\
				<head>\
					<meta charset="utf-8" />\
				</head>\
				<body>Please Wait...</body>\
			</html>'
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

const io = require("socket.io")(server, {
	cors: {
		origin: "*",
		methods: ["GET", "POST"],
	},
});

app.use(cors());

// const users = [];

// const addUser = (id, name, room) => {
// 	if (!id || !name || !room) {
// 		// console.log("Creating error");
// 		return { error: "One or more values are required" };
// 	}

// 	const user = { id, name, room };
// 	users.push(user);
// 	// console.log(user);

// 	return { user };
// };

// const getUser = (id) => {
// 	// console.log("GetUser parameter: ", id);
// 	// console.log("List of users: ", users);
// 	// console.log(
// 	// 	"Get User function: ",
// 	// 	users.find((user) => user.id === id)
// 	// );
// 	return users.find((user) => user.id === id);
// };

// const getUsers = (room) => {
// 	const room_users = users.filter((user) => user.room === room);
// 	return room_users;
// };

// const deleteUser = (id) => {
// 	users = users.filter((user) => user.id !== id);
// 	return;
// };

// Instructions:
// // 1. Create a class for a socket server
// // A socket server class will have multiple methods
// // 1. Create a chatroom
// // 2. Join a chatroom
// // 3. Leave a chatroom
// 4. Send a message to a chatroom

const SocketManager = require("./SocketManager.js");

const manager = new SocketManager();

io.use((socket, next) => {
	if (socket.handshake.query && socket.handshake.query.token) {
		jwt.verify(
			socket.handshake.query.token,
			config.get("jwtSecret"),
			function (err, decoded) {
				if (err) return next(new Error("Token is invalid or not found"));
				socket.decoded = decoded;
				next();
			}
		);
	} else {
		next(new Error("Token is invalid or not found"));
	}
}).on("connection", (socket) => {
	socket.on("joinRoom", ({ room }, callback) => {
		// Socket.decoded.user contains id and full_name
		const { id, full_name } = socket.decoded.user;
		console.log(id, full_name, room);
		// Socket id
		console.log("Socket id: ", socket.id);

		manager.addUserToRoom({ id, socketId: socket.id, name: full_name, room });
		console.log(manager.getRoom(room));

		// TODO
		// If an error occurs, send back an error message
		// if (error) {
		// 	console.log("Error: ", error);
		// 	return callback(error);
		// }
		// Connect the user to the room

		// socket.join(user.room);

		const users = manager.getUsersFromRoom(room);
		// Emit notification to all users in list
		users.forEach((user) => {
			socket.to(user.socketId).emit("notification", {
				msg: `${full_name} joined room: ${room}`,
			});
		});

		// // Emit a notification to everyone in the room notifying of new join
		// socket.in(room).emit("notification", { msg: `${full_name} joined` });
		// // Emit a new set of users to everyone
		// io.in(room).emit("users", getUsers(room));

		callback("success");
	});
	socket.on("sendMessage", ({ room, message }) => {
		console.log("sendMessage event triggered");

		const users = manager.getUsersFromRoom(room);

		users.forEach((user) => {
			socket.to(user.socketId).emit("message", {
				user: socket.decoded.user.full_name,
				msg: message,
			});
		});

		// const user = getUser(socket.decoded.user.id);
		// // console.log(
		// // 	"sendMessage event triggered by: ",
		// // 	socket.decoded.user.full_name,
		// // 	"users ",
		// // 	getUsers(user.room)
		// // );
		// // console.log("socket.decoded.user.id", socket.decoded.user.id);
		// // console.log(`${socket.decoded.user.full_name} sent ${message}`);
		// socket
		// 	.in(user.room)
		// 	.emit("message", { user: socket.decoded.user.full_name, msg: message });
	});
});

// Key: roomKey, Value: Socket room
// const rooms = {};

// rooms[id] = new Chatroom(parameters);

console.log("Server started");
