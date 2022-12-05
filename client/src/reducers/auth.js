import {
	REG_FAIL,
	REG_SUCCESS,
	LOGIN_FAIL,
	LOGIN_SUCCESS,
	LOGOUT,
} from "../actions/types";

const initialState = {
	token: null,
	isAuth: false,
	loading: true,
	user: null,
};

export default function (state = initialState, action) {
	const { type, payload } = action;

	switch (type) {
		case REG_SUCCESS:
			return {
				// Update these values... we are just testing for now
				...state,
				isAuth: true,
				user: payload,
				loading: false,
			};
		case REG_FAIL:
			return {
				...state,
				isAuth: false,
				user: null,
				loading: false,
			};
		case LOGIN_SUCCESS:
			return {
				...state,
				isAuth: true,
				user: payload,
				loading: false,
			};
		case LOGIN_FAIL:
			return {
				...state,
				isAuth: false,
				loading: false,
			};
		case LOGOUT:
			return {
				...state,
				token: null,
				isAuth: false,
				user: null,
				loading: false,
			};
		default:
			return state;
	}
}
