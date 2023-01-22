import axios from "axios";
import {
	LOGOUT,
	LOGIN_FAILED,
	LOGIN_SUCCESS,
	REGISTER_FAILED,
	REGISTER_SUCCESS,
} from "../reducers/authReducer";

// Import types
// import { LOGIN_SUCCESS, LOGIN_FAILED } from "./types";

export const login = (email, password) => async (dispatch) => {
	const config = {
		headers: {
			"Content-Type": "application/json",
		},
	};

	const body = JSON.stringify({ email, password });

	try {
		const res = await axios.post("/api/auth", body, config);
		const { token } = res.data;

		dispatch({
			type: LOGIN_SUCCESS,
			payload: token,
		});
	} catch (err) {
		console.log(err.response.data);
		dispatch({
			type: LOGIN_FAILED,
		});
	}
};

export const logout = () => async (dispatch) => {
	dispatch({
		type: LOGOUT,
	});
};

export const register =
	(full_name, email, password, phone) => async (dispatch) => {
		const config = {
			headers: {
				"Content-Type": "application/json",
			},
		};

		const body = JSON.stringify({ full_name, email, password, phone });

		try {
			const res = await axios.post("/api/users", body, config);
			const { token } = res.data;

			dispatch({
				type: REGISTER_SUCCESS,
				payload: token,
			});
		} catch (err) {
			console.log(err.response.data);
			dispatch({
				type: REGISTER_FAILED,
			});
		}
	};
