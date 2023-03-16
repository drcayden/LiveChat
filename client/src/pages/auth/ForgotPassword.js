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
	Link,
	Grid,
	Container,
	Stack,
} from "@mui/material";
import styles from "./styles/auth.module.css";

const ForgotPassword = () => {
	return (
		<div className="page">
			<Grid container className={styles.gridContainer} direction="column">
				<Grid item className={styles.gridItem} xs={12} sm={10} lg={8}>
					<Paper elevation={3}>
						<Stack className={styles.formFields} spacing={1}>
							<Typography variant="h5">Forgot Password</Typography>
							<TextField className={styles.textField} label="Email" />
							<Button variant="contained">Send recovery email</Button>
						</Stack>
					</Paper>
				</Grid>
			</Grid>
		</div>
	);
};

export default ForgotPassword;
