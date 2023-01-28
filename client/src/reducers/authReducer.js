import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Import the actions
// import { LOGIN_SUCCESS, LOGIN_FAILED } from "../actions/types";

const initialState = {
	token: null,
	isAuthed: false,
	loading: true,
	user: null,
};

export const authReducer = createSlice({
	name: "auth",
	initialState,
	reducers: {
		LOGOUT: (state, action) => {
			state.token = null;
			state.isAuthed = false;
			state.loading = false;
		},
		LOGIN_SUCCESS: (state, action) => {
			state.token = action.payload;
			state.isAuthed = true;
			state.loading = false;
		},
		LOGIN_FAILED: (state, action) => {
			state.token = null;
			state.isAuthed = false;
			state.loading = false;
		},
		REGISTER_SUCCESS: (state, action) => {
			state.token = action.payload;
			state.isAuthed = true;
			state.loading = false;
		},
		REGISTER_FAILED: (state, action) => {
			state.token = null;
			state.isAuthed = false;
			state.loading = false;
		},
		// logout: (state, action) => {
		// 	state.isAuthed = false;
		// 	state.loading = false;
		// },

		// type: (state, action) => {
		// 	state.value += action.payload;
		// },
		// equals: (state, action) => {
		// 	switch (state.operation) {
		// 		case "+":
		// 			let valPlus = parseInt(state.valueOne) + parseInt(state.valueTwo);
		// 			state.value = valPlus.toString();
		// 			break;
		// 		case "-":
		// 			let valMinus = parseInt(state.valueOne) - parseInt(state.valueTwo);
		// 			state.value = valMinus.toString();
		// 			break;
		// 		case "*":
		// 			let valMutliply = parseInt(state.valueOne) * parseInt(state.valueTwo);
		// 			state.value = valMutliply.toString();
		// 			break;
		// 		case "/":
		// 			let valDivide = parseInt(state.valueOne) / parseInt(state.valueTwo);
		// 			state.value = valDivide.toString();
		// 			break;
		// 		default:
		// 			break;
		// 	}
		// 	state.valueOne = state.value;
		// 	state.valueTwo = "";
		// 	state.operation = "";
		// },
		// setOne: (state, action) => {
		// 	state.valueOne += action.payload;
		// },
		// setTwo: (state, action) => {
		// 	state.valueTwo += action.payload;
		// },
		// setOperation: (state, action) => {
		// 	// If state.value does not contain any of the symbols '+', '-', '*', '/' then append
		// 	if (
		// 		!state.value.includes("+") &&
		// 		!state.value.includes("-") &&
		// 		!state.value.includes("*") &&
		// 		!state.value.includes("/")
		// 	) {
		// 		state.value += action.payload;
		// 		state.operation = action.payload;
		// 	}
		// },
		// clear: (state, action) => {
		// 	state.value = "";
		// 	state.operation = "";
		// 	state.valueOne = "";
		// 	state.valueTwo = "";
		// },
	},
});

export const {
	LOGIN_SUCCESS,
	LOGIN_FAILED,
	LOGOUT,
	REGISTER_FAILED,
	REGISTER_SUCCESS,
} = authReducer.actions;

export const selectAuth = (state) => state.auth.isAuthed;
export const selectLoading = (state) => state.auth.loading;
// export const operation = (state) => state.calc.operation;
export default authReducer.reducer;
