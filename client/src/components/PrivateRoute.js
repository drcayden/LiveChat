import React from "react";
import { Route, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

import { selectAuth, selectLoading } from "../reducers/authReducer";

// Loading Animation HERE

const PrivateRoute = ({ component: Component, ...rest }) => {
	const isAuthed = useSelector(selectAuth);
	const isLoading = useSelector(selectLoading);

	return isAuthed ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
