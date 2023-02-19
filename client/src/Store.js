import { configureStore } from "@reduxjs/toolkit";
import { applyMiddleware } from "@reduxjs/toolkit";
import { composeWithDevTools } from "redux-devtools-extension";
import thunk from "redux-thunk";

import authReducer from "./reducers/authReducer";

const Store = configureStore({
	reducer: {
		auth: authReducer,
	},
	middleware: [thunk],
	devTools: true,
});

export default Store;
