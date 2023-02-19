import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Import the actions
// import { LOGIN_SUCCESS, LOGIN_FAILED } from "../actions/types";

const initialState = {
	token: localStorage.getItem("token"),
	isAuthed: localStorage.getItem("isAuthed") || false,
	loading: true,
	user: null,
};

export const authReducer = createSlice({
	name: "auth",
	initialState,
	reducers: {
		LOGIN_SUCCESS: (state, action) => {
			state.token = action.payload;
			state.isAuthed = true;
			state.loading = false;
			localStorage.setItem("token", action.payload);
			localStorage.setItem("isAuthed", true);
		},
		LOGIN_FAILED: (state, action) => {
			state.token = null;
			state.isAuthed = false;
			state.loading = false;
			state.user = null;
			localStorage.removeItem("token");
			localStorage.removeItem("isAuthed");
		},
		REGISTER_SUCCESS: (state, action) => {
			state.token = action.payload;
			localStorage.setItem("token", action.payload);
			state.isAuthed = true;
			state.loading = false;
			localStorage.setItem("isAuthed", true);
		},
		REGISTER_FAILED: (state, action) => {
			state.token = null;
			state.isAuthed = false;
			state.loading = false;
			state.user = null;
			localStorage.removeItem("isAuthed");
			localStorage.removeItem("token");
		},
		LOGOUT: (state, action) => {
			state.token = null;
			state.isAuthed = false;
			state.loading = false;
			state.user = null;
			localStorage.removeItem("token");
			localStorage.removeItem("isAuthed");
		},
		GETUSERINFO_SUCCESS: (state, action) => {
			state.user = action.payload;
			state.loading = false;
		},
		AUTH_FAIL: (state, action) => {
			state.token = null;
			state.isAuthed = false;
			state.loading = false;
			state.user = null;
			localStorage.removeItem("isAuthed");
			localStorage.removeItem("token");
		},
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
export const selectUser = (state) => state.auth.user;
// export const operation = (state) => state.calc.operation;
export default authReducer.reducer;
