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

const Login = () => {
	return (
		<Container>
			<Grid container>
				<Grid item xs={12} sm={10} lg={8}>
					<Paper elevation={3}>
						<Stack>
							<Typography variant="h5">Login</Typography>
							<TextField label="Email" />
							<TextField label="Password" />
							<ul>
								<li>
									<Link to="/forgotpassword">Forgot Password</Link>
								</li>
								<li>
									<Link to="/register">I don't have a account</Link>
								</li>
							</ul>
							<Button>Login</Button>
						</Stack>
					</Paper>
				</Grid>
			</Grid>
		</Container>
	);
};

export default Login;
