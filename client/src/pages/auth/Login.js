import React, { useEffect } from "react";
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
} from "@mui/material";
import { Link } from "react-router-dom";
import styles from "./styles/auth.module.css";
import { register } from "../../actions/auth";

const Login = () => {
	useEffect(() => {
		// Console log login after 5 seconds
		register("Hello", "World!", "aAb()1!", "0000000000");
	}, []);

	return (
		<Container>
			<Grid
				container
				className={styles.gridContainer}
				direction="column"
				justifyContent="center"
			>
				<Grid item className={styles.gridItem} xs={12} sm={10} lg={8}>
					<Paper elevation={3}>
						<Stack className={styles.formFields}>
							<Typography variant="h5">Login</Typography>
							<TextField className={styles.textField} label="Email" />
							<TextField className={styles.textField} label="Password" />
							<ul>
								<li>
									<Link to="/forgotpassword">Forgot Password</Link>
								</li>
								<li>
									<Link to="/register">I don't have a account</Link>
								</li>
							</ul>
							<Button variant="contained">Login</Button>
						</Stack>
					</Paper>
				</Grid>
			</Grid>
		</Container>
	);
};

export default Login;
