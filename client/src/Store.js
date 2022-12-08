import { createStore, applyMiddleware } from "redux";
import { configureStore } from "@reduxjs/toolkit";
import { composeWithDevTools } from "redux-devtools-extension";
import rootReducer from "./reducers";
import thunk from "redux-thunk";

// Middleware
const middleware = [thunk];

// Initial State
const initialState = {};

const Store = configureStore({
	reducer: rootReducer,
	initialState,
	middleware,
	devTools: true,
});

export default Store;
