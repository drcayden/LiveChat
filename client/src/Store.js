import { configureStore } from "@reduxjs/toolkit";
import { applyMiddleware } from "@reduxjs/toolkit";
import { composeWithDevTools } from "redux-devtools-extension";
import thunk from "redux-thunk";

import authReducer from "./reducers/authReducer";
import chatReducer from "./reducers/chatReducer";

const Store = configureStore({
	reducer: {
		auth: authReducer,
		chat: chatReducer,
	},
	middleware: [thunk],
	devTools: true,
});

export default Store;
