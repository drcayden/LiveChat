import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

import { selectAuth } from "../reducers/authReducer";

// Loading Animation HERE

const PrivateRoute = ({ component: Component, ...rest }) => {
	const isAuthed = useSelector(selectAuth);

	return isAuthed ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
