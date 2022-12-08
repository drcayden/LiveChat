import axios from "axios";

import {
	REG_FAIL,
	REG_SUCCESS,
	LOGIN_FAIL,
	LOGIN_SUCCESS,
	LOGOUT,
} from "./types";

export const register = () => async (dispatch) => {
	console.log("Inside action, before dispatch");
	dispatch({
		type: REG_SUCCESS,
		payload: "It worked!!!",
	});
	// try {
	// 	await console.log("register was called");
	// 	dispatch({
	// 		type: REG_SUCCESS,
	// 		payload: "It worked!!!",
	// 	});
	// } catch (err) {
	// 	dispatch({
	// 		type: REG_FAIL,
	// 	});
	// }
};
