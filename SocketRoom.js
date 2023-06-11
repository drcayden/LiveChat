module.exports = class SocketRoom {
	room_id;
	created_at;
	updated_at;
	users = [];

	constructor(room_id, user) {
		this.room_id = room_id;
		this.users = [user];
		this.created_at = new Date();
		this.updated_at = new Date();
	}

	getInfo() {
		return {
			room_id: this.room_id,
			users: this.users,
			created_at: this.created_at,
			updated_at: this.updated_at,
		};
	}

	getUsers() {
		return this.users;
	}

	getUser(id) {
		return this.users.find((user) => user.id === id);
	}

	// Check to see if this.users already has a user with the same id
	// if id does update the socketId
	addUser(user) {
		console.log("0x16");
		const userIndex = this.users.findIndex((u) => u.id === user.id);
		if (userIndex !== -1) {
			this.users[userIndex].socketId = user.socketId;
		} else {
			this.users.push(user);
		}

		this.updated_at = new Date();
		return this.users;
	}

	removeUser(user) {
		this.users = this.users.filter((list) => list !== user);
		console.log("user removed from room");
		this.updated_at = new Date();
		return this.users;
	}
};

// user1: {
// 	id: abc123,
// 	socketId: abc42141,
// }

// user2: {
// 	id: abc123,
// 	socketId: asdfgaergh,
// }
