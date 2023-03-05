import axios from "axios";
import {
	CHAT_SUCCESS,
	CHAT_FAILED,
	CHAT_CREATION_SUCCESS,
	PUBLIC_CHAT_SUCCESS,
	PUBLIC_CHAT_FAILED,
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
	(chat_name, chat_description, publicity) => async (dispatch) => {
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

		const body = JSON.stringify({ chat_name, chat_description, publicity });

		try {
			const res = await axios.post("/api/chat", body, config);
			dispatch({
				type: CHAT_CREATION_SUCCESS,
				payload: res.data.chat,
			});
		} catch (err) {
			dispatch({
				type: CHAT_FAILED,
			});
		}
	};
