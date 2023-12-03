import axios from "axios";
import {
	CHAT_SUCCESS,
	CHAT_FAILED,
	CHAT_CREATION_SUCCESS,
	CHAT_CREATION_FAILED,
	PUBLIC_CHAT_SUCCESS,
	PUBLIC_CHAT_FAILED,
	CHAT_USERADD_SUCCESS,
	CHAT_USERADD_FAILED,
	CHAT_USERGONE_SUCCESS,
	CHAT_USERGONE_FAILED,
	CHAT_GETCFID_FAILED,
	CHAT_GETCFID_SUCCESS,
	CHAT_GETMSGID_FAILED,
	CHAT_GETMSGID_SUCCESS,
	CHAT_SNDMSG_FAILED,
	CHAT_SNDMSG_SUCCESS,
	CHAT_PROMOTE_SUCCESS,
	CHAT_BANUSER_SUCCESS
} from "./types";
import { setToken } from "../util/setToken";

export const getAllPrivateChats = () => async (dispatch) => {
	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	try {
		const res = await axios.get("/api/chat");
		dispatch({
			type: CHAT_SUCCESS,
			payload: res.data.chats,
		});
	} catch (err) {
		dispatch({
			type: CHAT_FAILED,
		});
	}
};

export const getAllPublicChats = () => async (dispatch) => {
	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	try {
		const res = await axios.get("/api/chat/public");
		dispatch({
			type: PUBLIC_CHAT_SUCCESS,
			payload: res.data.chats,
		});
	} catch (err) {
		dispatch({
			type: PUBLIC_CHAT_FAILED,
		});
	}
};

export const createNewChat =
	(chat_name, chat_description, publicity, livestream_url) => async (dispatch) => {
		const config = {
			headers: {
				"Content-Type": "application/json",
			},
		};

		if (localStorage.token) {
			setToken(localStorage.token);
		} else {
			setToken(null);
		}

		const body = JSON.stringify({
			chat_name,
			chat_description,
			publicity,
			livestream_url
		});

		try {
			const res = await axios.post("/api/chat", body, config);
			dispatch({
				type: CHAT_CREATION_SUCCESS,
				payload: res.data.chat,
			});
		} catch (err) {
			dispatch({
				type: CHAT_CREATION_FAILED,
			});
		}
	};

export const addUserToChat = (chat_id, user) => async (dispatch) => {
	const config = {
		headers: {
			"Content-Type": "application/json",
		},
	};

	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	const body = JSON.stringify({ new_user: user });

	try {
		const res = await axios.put(`/api/chat/${chat_id}/addUser`, body, config);
		dispatch({
			type: CHAT_USERADD_SUCCESS,
			payload: res.data.chat,
		});
	} catch (err) {
		dispatch({
			type: CHAT_USERADD_FAILED,
		});
	}
};

export const removeUserFromChat =
	(chat_id, selectedUser) => async (dispatch) => {
		const config = {
			headers: {
				"Content-Type": "application/json",
			},
		};

		if (localStorage.token) {
			setToken(localStorage.token);
		} else {
			setToken(null);
		}

		const body = JSON.stringify({ selectedUser });

		try {
			const res = await axios.put(
				`/api/chat/${chat_id}/removeUser`,
				body,
				config
			);
			dispatch({
				type: CHAT_USERGONE_SUCCESS,
				payload: res.data.chat,
			});
		} catch (err) {
			dispatch({
				type: CHAT_USERGONE_FAILED,
			});
		}
	};

export const getChatFromId = (chat_id) => async (dispatch) => {
	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	try {
		const res = await axios.get(`/api/chat/${chat_id}`);
		console.log(res.data.chat);
		dispatch({
			type: CHAT_GETCFID_SUCCESS,
			payload: res.data.chat,
		});
	} catch (err) {
		dispatch({
			type: CHAT_GETCFID_FAILED,
		});
	}
};

export const getMessagesFromId = (chat_id) => async (dispatch) => {
	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	try {
		const res = await axios.get(`/api/message/${chat_id}`);

		dispatch({
			type: CHAT_GETMSGID_SUCCESS,
			payload: res.data,
		});
	} catch (err) {
		dispatch({
			type: CHAT_GETMSGID_FAILED,
		});
		console.error(err);
	}
};

export const sendMessageFromId = (content, parent_chat) => async (dispatch) => {
	const config = {
		headers: {
			"Content-Type": "application/json",
		},
	};

	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	const body = JSON.stringify({ content, parent_chat });

	try {
		const res = await axios.post(`/api/message`, body, config);

		dispatch({
			type: CHAT_SNDMSG_SUCCESS,
			payload: res.data.message,
		});
	} catch (err) {
		dispatch({
			type: CHAT_SNDMSG_FAILED,
		});
		console.error(err);
	}
};

export const promoteUser = (chatId, userId) => async (dispatch) => {
	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	try {
		const res = await axios.patch(`/api/chat/${chatId}/promote/${userId}`);

		dispatch({
			type: CHAT_PROMOTE_SUCCESS,
			payload: res.data.chat,
		});
	} catch (err) {
		dispatch({
			type: CHAT_FAILED,
		});
		console.error(err);
	}
};

export const banUserFromChat = (chat_id, user) => async (dispatch) => {
	const config = {
		headers: {
			"Content-Type": "application/json",
		},
	};

	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	const body = JSON.stringify({ ban_user: user });

	try {
		const res = await axios.put(`/api/chat/${chat_id}/banUser`, body, config);
		dispatch({
			type: CHAT_BANUSER_SUCCESS,
			payload: res.data.chat,
		});
	} catch (err) {
		dispatch({
			type: CHAT_FAILED,
		});
	}
};