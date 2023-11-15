import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import {
	Button,
	Typography,
	TextField,
	Paper,
	Grid,
	Container,
	Stack,
} from "@mui/material";
import { Link } from "react-router-dom";
import styles from "./styles/auth.module.css";

import { login, logout } from "../../actions/authActions";

import { useDispatch, useSelector } from "react-redux";
import { selectAuth } from "../../reducers/authReducer";
import { setAlert } from "../../actions/alertActions";

const Login = () => {
	const isAuthed = useSelector(selectAuth);
	const dispatch = useDispatch();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	if (isAuthed) {
		return <Navigate to="/chats" />;
	}

	const handleSubmit = (e) => {
		e.preventDefault();
		if(email === "" || password === "") return dispatch(setAlert("Please fill in all fields", 3000, "top-right", "error"));
		dispatch(login(email, password));
	};

	return (
		<div className="page">
			<Grid container className={styles.gridContainer} direction="column">
				<Grid item className={styles.gridItem} xs={12} sm={10} lg={8}>
					<Paper elevation={3}>
						<Stack className={styles.formFields} spacing={1}>
							<Typography variant="h5">Login</Typography>
							<TextField
								type="email"
								className={styles.textField}
								label="Email"
								onChange={(e) => setEmail(e.target.value)}
							/>
							<TextField
								type="password"
								className={styles.textField}
								label="Password"
								onChange={(e) => setPassword(e.target.value)}
							/>
							<ul>
								<li>
									<Link to="/forgotpassword">Forgot Password</Link>
								</li>
								<li>
									<Link to="/register">I don't have a account</Link>
								</li>
							</ul>
							<Button
								variant="contained"
								onClick={(e) => handleSubmit(e)}
							>
								Login
							</Button>
							{/* <Button
								hidden
								variant="contained"
								onClick={() => dispatch(logout())}
							>
								Reset session data and logout.
							</Button> */}
						</Stack>
					</Paper>
				</Grid>
			</Grid>
		</div>
	);
};

export default Login;
