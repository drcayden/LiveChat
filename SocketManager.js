const SocketRoom = require("./SocketRoom");

module.exports = class SocketManager {
	rooms;
	createdAt;
	updatedAt;
	numRooms;
	numUsers;

	constructor() {
		this.rooms = {};
		this.roomMapping = {};
		this.numRooms = 0;
		this.numUsers = 0;
		this.createdAt = new Date();
		this.updatedAt = new Date();
	}

	getManagerInfo() {
		return {
			numRooms: this.numRooms,
			numUsers: this.numUsers,
			createdAt: this.createdAt,
			updatedAt: this.updatedAt,
		};
	}

	getAllRoomInfo() {
		console.log("Get rooms info triggered: ", new Date().toLocaleString());
		let roomNum = 0;
		for (let room in this.rooms) {
			console.log(`===========Room ${roomNum++}============`);
			console.log("Room: ", room);
			console.log("Users: ", this.rooms[room].users);
		}
	}

	getRoom(room_id) {
		return this.rooms[room_id];
	}

	// Add a user to a room, create the room if it doesn't exist
	addUserToRoom(userData) {
		if (!this.rooms[userData.room]) {
			this.rooms[userData.room] = new SocketRoom(userData.room, userData);
			this.roomMapping[userData.socketId] = userData.room;
			return this.rooms[userData.room].room_id;
		}

		this.rooms[userData.room].addUser(userData);
		this.roomMapping[userData.socketId] = userData.room;
		return this.rooms[userData.room].room_id;
	}

	getUsersFromRoom(room_id) {
		if (!this.rooms[room_id]) return [];
		return this.rooms[room_id].getUsers();
	}

	removeUserFromRoom(socketId) {
		if (!this.roomMapping[socketId]) {
			return
		}
		const room_id = this.roomMapping[socketId];
		return this.rooms[room_id].removeUser(socketId);
	}
};
