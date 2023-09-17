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
	pingInterval: 20000,
	pingTimeout: 10000
});

app.use(cors());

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

		// Add the room property to the socket
		socket.room = room;

		manager.addUserToRoom({ id, socketId: socket.id, name: full_name, room });

		const users = manager.getUsersFromRoom(room);
		// Emit notification to all users in list
		users.forEach((user) => {
			socket.to(user.socketId).emit("notification", {
				msg: `${full_name} joined room: ${room}`,
			});
		});

		users.forEach((user) => {
			socket.to(user.socketId).emit("usersListChanged", {
				users
			});
		});

		console.log("Users in room: ", users);

		// manager.getAllRoomInfo();

		callback({status: "success", userList: users});
	});
	socket.on("disconnect", (reason) => {
		let users = [];
		try {
			users = manager.removeUserFromRoom(socket.id);
		} catch (err) {
			console.log(err)
		}

		users?.forEach((user) => {
			console.log('User.socketId =======> ', user.socketId)
			socket.to(user.socketId).emit("usersListChanged", {
				users
			});
		});

		// manager.getAllRoomInfo();
	})
	socket.on("sendMessage", ({ id, room, message, date }) => {
		const users = manager.getUsersFromRoom(room);

		// if (users?.length > 1) {
		users.forEach((user) => {
			socket.to(user.socketId).emit("message", {
				_id: id,
				parent_chat: room,
				sender: socket.decoded.user.id,
				user: socket.decoded.user.full_name,
				msg: message,
				date,
			});
		});
		// }

		// console.log({
		// 	_id: id,
		// 	parent_chat: room,
		// 	sender: socket.decoded.user.id,
		// 	user: socket.decoded.user.full_name,
		// 	msg: message,
		// 	date,
		// });
	});
});

console.log("Server started");
