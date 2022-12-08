import React from "react";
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
import { handle } from "express/lib/application";

const Register = () => {
	const [formData, setFormData] = React.useState({
		name: "",
		email: "",
		password: "",
		phone: "",
	});

	const { name, email, password, phone } = formData;

	const onChange = (e) =>
		setFormData({ ...formData, [e.target.name]: e.target.value });

	const onSubmit = (e) => {
		e.preventDefault();
		console.log(formData);
		console.log("Submitting form");
	};

	return (
		<Container>
			<Grid
				container
				className={styles.gridContainer}
				direction="column"
				justifyContent="center"
			>
				<Grid className={styles.gridItem} item xs={12} sm={10} lg={8}>
					<Paper elevation={3}>
						<form className={styles.formFields} onSubmit={(e) => onSubmit(e)}>
							<Typography variant="h5">Register</Typography>
							<Stack spacing={1}>
								<FormControl fullWidth className={styles.formField}>
									<InputLabel>Name</InputLabel>
									<TextField
										className={styles.textField}
										label="Name"
										value={name}
										onChange={(e) => onChange(e)}
									/>
								</FormControl>
								<FormControl fullWidth className={styles.formField}>
									<InputLabel>Email</InputLabel>
									<TextField
										className={styles.textField}
										label="Email"
										value={email}
										onChange={(e) => onChange(e)}
									/>
								</FormControl>
								<FormControl fullWidth className={styles.formField}>
									<InputLabel>Password</InputLabel>
									<TextField
										className={styles.textField}
										label="Password"
										value={password}
										onChange={(e) => onChange(e)}
									/>
								</FormControl>
								<FormControl fullWidth className={styles.formField}>
									<InputLabel>Phone Number</InputLabel>
									<TextField
										className={styles.textField}
										label="Phone Number"
										value={phone}
										onChange={(e) => onChange(e)}
									/>
								</FormControl>
							</Stack>
							{/* <ul>
								<li>
									<Link to="/login">I have a account</Link>
								</li>
							</ul> */}
							<input type="submit" value="Register" />
						</form>
					</Paper>
				</Grid>
			</Grid>
		</Container>
	);
};

export default Register;
