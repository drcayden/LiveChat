import * as React from "react";
import {
	Button,
	Typography,
	IconButton,
	Toolbar,
	Box,
	AppBar,
} from "@mui/material";
import { Link } from "react-router-dom";

import styles from "./styles/navbar.module.css";

const NavBar = () => {
	const onLogoutClick = () => {
		console.log("Error");
	};

	const pagesAuth = [
		<Link to="/chats">Find a Chat Room</Link>,
		<Link to="/chatroom">Join a Chat Room</Link>,
		<Link to="/profile">Profile</Link>,
		<a href="#" onClick={() => onLogoutClick()}>
			Logout
		</a>,
	];

	const pagesUnauth = [
		<Link to="/login">Login</Link>,
		<Link to="/register">Register</Link>,
	];

	return (
		<Box sx={{ flexGrow: 1 }}>
			<AppBar position="static">
				<Toolbar>
					<Typography variant="h4">Blythical</Typography>
					<Typography variant="button">
						<ul className={styles.navLinks}>
							<li>
								<Link to="/">Home</Link>
							</li>
							{pagesUnauth.map((page) => (
								<li>{page}</li>
							))}
						</ul>
					</Typography>
				</Toolbar>
			</AppBar>
		</Box>
	);
};

export default NavBar;
