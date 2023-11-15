import axios from "axios";
import {
	LOGOUT,
	LOGIN_FAILED,
	LOGIN_SUCCESS,
	REGISTER_FAILED,
	REGISTER_SUCCESS,
	GETUSERINFO_SUCCESS,
	AUTH_FAILED,
} from "./types";
import { setToken } from "../util/setToken";
import { setAlert } from "./alertActions";

export const getUserInfo = () => async (dispatch) => {
	if (localStorage.token) {
		setToken(localStorage.token);
	} else {
		setToken(null);
	}

	try {
		const res = await axios.get("/api/auth");
		dispatch({
			type: GETUSERINFO_SUCCESS,
			payload: res.data,
		});
	} catch (err) {
		dispatch({
			type: AUTH_FAILED,
		});
	}
};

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
		dispatch(getUserInfo());
		dispatch(setAlert('You actually remembered your password', 3000, 'top-right', 'success'))
	} catch (err) {
		dispatch({
			type: LOGIN_FAILED,
		});
		dispatch(setAlert('Your password failed you', 3000, 'top-right', 'error'))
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

			dispatch(getUserInfo());
			dispatch(setAlert("Register successful! Welcome to LiveChat!", 3000, 'top-right', 'success'))
		} catch (err) {
			dispatch({
				type: REGISTER_FAILED,
			});

			console.log(err.response.data.errors);
			const errors = err.response.data.errors;
			errors.forEach((error) => {
				dispatch(setAlert(error.msg, 3000, 'top-right', 'error'));	
			});
		}
	};
