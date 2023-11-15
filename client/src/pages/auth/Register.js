import React, { useState } from "react";
import {
	Button,
	Typography,
	IconButton,
	Toolbar,
	Box,
	AppBar,
	TextField,
	Paper,
	Grid,
	Container,
	Stack,
	FormControl,
	InputLabel,
} from "@mui/material";
import { Link } from "react-router-dom";
import styles from "./styles/auth.module.css";
import axios from "axios";

import { useDispatch, useSelector } from "react-redux";
import { selectAuth } from "../../reducers/authReducer";

import { register } from "../../actions/authActions";
import { Navigate } from "react-router-dom";
import { setAlert } from "../../actions/alertActions";

const Register = () => {
	const isAuthed = useSelector(selectAuth);
	const dispatch = useDispatch();

	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [phone, setPhone] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		if(name === "" || phone === "" || email === "" || password === "" || confirmPassword === "") return dispatch(setAlert("Please fill in all fields", 3000, "top-right", "error"));
		if (password !== confirmPassword) return dispatch(setAlert("The passwords don't match!", 3000, "top-right", "error"))
		dispatch(register(name, email, password, phone));
	};

	if (isAuthed) {
		return <Navigate to="/chats" />;
	}

	return (
		<div className="page">
			<Grid container className={styles.gridContainer} direction="column">
				<Grid item className={styles.gridItem} xs={12} sm={10} lg={8}>
					<Paper elevation={3}>
						<Stack className={styles.formFields} spacing={1}>
							<Typography variant="h5">REGISTER for a NEW account!</Typography>
							<TextField
								className={styles.textField}
								label="Name"
								type="name"
								onChange={(e) => setName(e.target.value)}
							/>
							<TextField
								className={styles.textField}
								label="Email"
								type="email"
								onChange={(e) => setEmail(e.target.value)}
							/>
							<TextField
								className={styles.textField}
								label="Password"
								type="password"
								onChange={(e) => setPassword(e.target.value)}
							/>
							<TextField
								className={styles.textField}
								label="Confirm Password"
								type="password"
								onChange={(e) => setConfirmPassword(e.target.value)}
							/>
							<TextField
								className={styles.textField}
								label="Phone"
								type="phone"
								onChange={(e) => setPhone(e.target.value)}
							/>
							<ul>
								<li>
									<Link to="/login">I actually have a account</Link>
								</li>
							</ul>
							<Button
								variant="contained"
								onClick={(e) => handleSubmit(e)}
							>
								REGISTER!
							</Button>
						</Stack>
					</Paper>
				</Grid>
			</Grid>
		</div>
	);
};

export default Register;
