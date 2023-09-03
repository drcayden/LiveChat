import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
	isSidebarOpen: false,
};

export const interfaceReducer = createSlice({
	name: "interface",
	initialState,
	reducers: {
		SIDEBAR_TOGGLE: (state, action) => {
			state.isSidebarOpen = !state.isSidebarOpen;
		},
	},
});

export const { SIDEBAR_TOGGLE } = interfaceReducer.actions;

export const selectIsSidebarOpen = (state) => state.interface.isSidebarOpen;

export default interfaceReducer.reducer;
