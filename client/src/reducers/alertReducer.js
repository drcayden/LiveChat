import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
	alerts: [],
};

export const alertReducer = createSlice({
	name: "alert",
	initialState,
	reducers: {
		SET_ALERT: (state, action) => {
			state.alerts = [...state.alerts, action.payload];
        },
        REMOVE_ALERT: (state, action) => {
            state.alerts = state.alerts.filter((alert) => alert.id !== action.payload);
		}
	}}
);

export const selectAlerts = (state) => state.alert.alerts;
export default alertReducer.reducer;
