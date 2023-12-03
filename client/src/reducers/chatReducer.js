import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
	privateChats: [],
	publicChats: [],
	loading: true,
	selectedChat: {},
	messages: [],
	error: {},
	notification: {}
};

export const chatReducer = createSlice({
	name: "chat",
	initialState,
	reducers: {
		CHAT_SUCCESS: (state, action) => {
			state.loading = false;
			state.privateChats = action.payload;
			state.error = {};
		},
		CHAT_FAILED: (state, action) => {
			state.loading = false;
		},
		PUBLIC_CHAT_SUCCESS: (state, action) => {
			state.loading = false;
			state.publicChats = action.payload;
			state.error = {};
		},
		CHAT_CREATION_SUCCESS: (state, action) => {
			state.loading = false;
			state.privateChats = [action.payload, ...state.privateChats];
			state.error = {};
		},
		CHAT_CREATION_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_GETCFID_SUCCESS: (state, action) => {
			state.loading = false;
			state.selectedChat = action.payload;
			state.error = {};
		},
		CHAT_GETCFID_FAILED: (state, action) => {
			state.loading = false;
			state.error = {code: 404, message: "Not found"}
		},
		CHAT_GETMSGID_SUCCESS: (state, action) => {
			state.messages = action.payload;
			state.loading = false;
			state.error = {};
		},
		CHAT_GETMSGID_FAILED: (state, action) => {
			state.loading = false;
		},
		PUBLIC_CHAT_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_SNDMSG_SUCCESS: (state, action) => {
			state.loading = false;		
			state.error = {};
		},
		CHAT_SNDMSG_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_RCVMSG_SUCCESS: (state, action) => {
			state.loading = false;
			state.messages.push(action.payload);
			state.error = {};
		},
		CHAT_RCVMSG_FAILED: (state, action) => {
			state.loading = false;
		},
		CHAT_USERADD_SUCESSS: (state, action) => {
			state.loading = false;
			state.selectedChat = action.payload;
			state.error = {};
		},
		CHAT_PROMOTE_SUCCESS: (state, action) => {
			state.loading = false;
			state.selectedChat = action.payload;
			state.error = {};
		},
		CHAT_BANUSER_SUCCESS: (state, action) => {
			state.loading = false;
			state.selectedChat = action.payload;
			state.error = {};
		},
		CHAT_RCVNTF_SUCCESS: (state, action) => {
			state.loading = false;
			// state.notification = [...state.notification, action.payload];
			state.notification = action.payload
			state.error = {};
		}
	}}
);

export const { CHAT_SUCCESS, CHAT_FAILED } = chatReducer.actions;

export const selectLoading = (state) => state.chat.loading;
export const selectPrivateChats = (state) => state.chat.privateChats;
export const selectPublicChats = (state) => state.chat.publicChats;
export const selectChat = (state) => state.chat.selectedChat;
export const selectMessages = (state) => state.chat.messages;
export const selectError = (state) => state.chat.error;
export const selectNotification = (state) => state.chat.notification;
export default chatReducer.reducer;
