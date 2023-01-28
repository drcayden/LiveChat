import * as React from "react";
import { Typography, Toolbar, Box, AppBar } from "@mui/material";
import { Link } from "react-router-dom";

import styles from "./styles/navbar.module.css";

import { useDispatch, useSelector } from "react-redux";
import { selectAuth } from "../reducers/authReducer";

import { logout } from "../actions/authActions";

const NavBar = () => {
	const isAuthed = useSelector(selectAuth);
	const dispatch = useDispatch();

	const onLogoutClick = () => {
		dispatch(logout());
	};

	const pagesAuth = [
		<Link to="/chats">Find a Chat Room</Link>,
		<Link to="/chatroom">Join a Chat Room</Link>,
		<Link to="/profile">Profile</Link>,
		<a onClick={() => onLogoutClick()}>Logout</a>,
	];

	const pagesUnauth = [
		<Link to="/login">Login</Link>,
		<Link to="/register">Register</Link>,
	];

	return (
		<Box sx={{ flexGrow: 1 }}>
			<AppBar position="static">
				<Toolbar>
					<Link to="/">
						<Typography variant="h4">Blythical</Typography>
					</Link>
					<Typography variant="button">
						<ul className={styles.navLinks}>
							<li>
								<Link to="/">Home</Link>
							</li>
							{isAuthed
								? pagesAuth.map((page) => {
										return <li>{page}</li>;
								  })
								: pagesUnauth.map((page) => {
										return <li>{page}</li>;
								  })}
						</ul>
					</Typography>
				</Toolbar>
			</AppBar>
		</Box>
	);
};

export default NavBar;
