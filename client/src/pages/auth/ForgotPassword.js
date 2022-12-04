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

const ForgotPassword = () => {
	return (
		<Container>
			<Grid container>
				<Grid item xs={12} sm={10} lg={8}>
					<Paper elevation={3}>
						<Stack>
							<Typography variant="h5">Forgot Password</Typography>
							<TextField label="Email" />
							<Button>Send recovery email</Button>
						</Stack>
					</Paper>
				</Grid>
			</Grid>
		</Container>
	);
};

export default ForgotPassword;
