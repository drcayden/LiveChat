import axios from "axios";
import { LOGOUT, loginFailed, loginSuccess } from "../reducers/authReducer";

export const login = (email, password) => async (dispatch) => {
	const config = {
		headers: {
			"Content-Type": "application/json",
		},
	};

	console.log("Actions: ", email, password);

	const body = JSON.stringify({ email, password });

	try {
		const res = await axios.post("/api/auth", body, config);
		const { token } = res.data;

		dispatch({
			type: loginSuccess,
			payload: token,
		});
	} catch (err) {
		console.log(err);
		dispatch({
			type: loginFailed,
		});
	}
};

export const logout = () => async (dispatch) => {
	dispatch({
		type: LOGOUT,
	});
};
