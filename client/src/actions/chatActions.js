import axios from "axios";
import { CHAT_SUCCESS, CHAT_FAILED } from "./types";
import { setToken } from "../util/setToken";

export const getAllChats = () => async (dispatch) => {
	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	try {
		const res = await axios.get("/api/chat");
		console.log(res.data);
		dispatch({
			type: CHAT_SUCCESS,
			payload: res.data,
		});
	} catch (err) {
		dispatch({
			type: CHAT_FAILED,
		});
	}
};
