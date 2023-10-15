export class Chatroom {
	constructor(id, chat_name) {
		this.id = id;
		this.chat_name = chat_name;
		this.users = [];
	}

	getChatName() {
		return this.chat_name;
	}

	findUserById(id) {
		for (let i = 0; i < this.users.length; i++) {
			if (this.users[i].id === id) {
				return this.users[i];
			}
		}
		return null;
	}

	getUsers() {
		return this.users;
	}

	addUser(user) {
		if (this.findUserById(user.id)) {
			return;
		}
		this.users.push(user);
	}

	removeUser(user) {
		if (!this.findUserById(user.id)) {
			return;
		}

		this.users = this.users.filter((user) => user.id !== id);
		return;
	}
}
