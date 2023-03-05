import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
	chats: [],
	loading: true,
};

export const chatReducer = createSlice({
	name: "chat",
	initialState,
	reducers: {
		CHAT_SUCCESS: (state, action) => {
			state.loading = false;
			state.chats = action.payload;
		},
		CHAT_CREATION_SUCCESS: (state, action) => {
			state.loading = false;
			state.chats = [action.payload, ...state.chats];
		},
		CHAT_FAILED: (state, action) => {
			state.loading = false;
			state.chats = [];
		},
	},
});

export const { CHAT_SUCCESS, CHAT_FAILED } = chatReducer.actions;

export const selectLoading = (state) => state.chat.loading;
export const selectChats = (state) => state.chat.chats;
export default chatReducer.reducer;
