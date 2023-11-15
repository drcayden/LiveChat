import { configureStore } from "@reduxjs/toolkit";
import { applyMiddleware } from "@reduxjs/toolkit";
import { composeWithDevTools } from "redux-devtools-extension";
import thunk from "redux-thunk";

import authReducer from "./reducers/authReducer";
import chatReducer from "./reducers/chatReducer";
import interfaceReducer from "./reducers/interfaceReducer";
import alertReducer from "./reducers/alertReducer";

const Store = configureStore({
	reducer: {
		auth: authReducer,
		chat: chatReducer,
		interface: interfaceReducer,
		alert: alertReducer
	},
	middleware: [thunk],
	devTools: true,
});

export default Store;
