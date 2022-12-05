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
} from "@mui/material";
import { Link } from "react-router-dom";
import styles from "./styles/auth.module.css";

const Register = () => {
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
						<Stack className={styles.formFields}>
							<Typography variant="h5">Register</Typography>
							<TextField className={styles.textField} label="Name" />
							<TextField className={styles.textField} label="Email" />
							<TextField className={styles.textField} label="Password" />
							<TextField className={styles.textField} label="Phone number" />
							<ul>
								<li>
									<Link to="/login">I have a account</Link>
								</li>
							</ul>
							<Button>Register</Button>
						</Stack>
					</Paper>
				</Grid>
			</Grid>
		</Container>
	);
};

export default Register;
