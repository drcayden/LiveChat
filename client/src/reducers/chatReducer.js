import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
	privateChats: [],
	publicChats: [],
	loading: true,
	selectedChat: {},
	messages: [],
};

export const chatReducer = createSlice({
	name: "chat",
	initialState,
	reducers: {
		CHAT_SUCCESS: (state, action) => {
			state.loading = false;
			state.privateChats = action.payload;
		},
		CHAT_FAILED: (state, action) => {
			state.loading = false;
		},
		PUBLIC_CHAT_SUCCESS: (state, action) => {
			state.loading = false;
			state.publicChats = action.payload;
		},
		CHAT_CREATION_SUCCESS: (state, action) => {
			state.loading = false;
			state.privateChats = [action.payload, ...state.privateChats];
		},
		CHAT_CREATION_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_GETCFID_SUCCESS: (state, action) => {
			state.loading = false;
			state.selectedChat = action.payload;
		},
		CHAT_GETCFID_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_GETMSGID_SUCCESS: (state, action) => {
			state.messages = action.payload;
			state.loading = false;
		},
		CHAT_GETMSGID_FAILED: (state, action) => {
			state.loading = false;
		},
		PUBLIC_CHAT_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_SNDMSG_SUCCESS: (state, action) => {
			state.loading = false;
			// state.messages.push(action.payload);
		},
		CHAT_SNDMSG_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_RCVMSG_SUCCESS: (state, action) => {
			state.loading = false;
			// if (
			// 	(action.payload.sender !== action.payload) !==
			// 	state.messages[state.messages.length - 1]
			// ) {
			state.messages.push(action.payload);
			// }
		},
		CHAT_RCVMSG_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_USERADD_SUCESSS: (state, action) => {
			state.loading = false;
			state.selectedChat = action.payload;
		},
		// CHAT_USERADD_FAILED: (state, action) => {
		// 	state.loading = false;
		// },
		// CHAT_USERGONE_SUCESSS: (state, action) => {
		// 	state.loading = false;
		// },
		// CHAT_USERGONE_FAILED: (state, action) => {
		// 	state.loading = false;
		// },
	},
});

export const { CHAT_SUCCESS, CHAT_FAILED } = chatReducer.actions;

export const selectLoading = (state) => state.chat.loading;
export const selectPrivateChats = (state) => state.chat.privateChats;
export const selectPublicChats = (state) => state.chat.publicChats;
export const selectChat = (state) => state.chat.selectedChat;
export const selectMessages = (state) => state.chat.messages;
export default chatReducer.reducer;
