import React, { useEffect } from "react";
import { Typography, Toolbar, Box, AppBar, rgbToHex } from "@mui/material";
import { Link } from "react-router-dom";

import styles from "./styles/navbar.module.css";

import { useDispatch, useSelector } from "react-redux";
import { selectAuth } from "../reducers/authReducer";

import { getUserInfo, logout } from "../actions/authActions";

const NavBar = () => {
	const isAuthed = useSelector(selectAuth);
	const dispatch = useDispatch();

	const onLogoutClick = () => {
		dispatch(logout());
	};

	const pagesAuth = [
		<Link to="/chats">Find Chats</Link>,
		// <Link to="/profile">Profile</Link>,
		// <Link to="/appdownload">GET THE LIVECHAT APPLICATION</Link>,
		<a onClick={() => onLogoutClick()}>Logout</a>,
	];

	const pagesUnauth = [
		<Link to="/login">Login</Link>,
		<Link to="/register">Register</Link>,
	];

	dispatch(getUserInfo());

	return (
		<Box sx={{ flexGrow: 1 }}>
			{/* Position: Static, Position: Sticky, Position: Fixed */}
			<AppBar
				position="fixed"
				className={styles.navBar}
				style={{
					background: "rgb(50, 100, 50)",
				}}
			>
				<Toolbar>
					<Link to="/">
						<Typography variant="h4">LiveChat</Typography>
					</Link>
					<Typography variant="button">
						<ul className={styles.navLinks}>
							{isAuthed
								? pagesAuth.map((page, index) => {
										return <li key={index}>{page}</li>;
								  })
								: pagesUnauth.map((page, index) => {
										return <li key={index}>{page}</li>;
								  })}
						</ul>
					</Typography>
				</Toolbar>
			</AppBar>
		</Box>
	);
};

export default NavBar;
