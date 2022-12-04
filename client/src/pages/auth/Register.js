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

const Register = () => {
	return (
		<Container>
			<Grid container>
				<Grid item xs={12} sm={10} lg={8}>
					<Paper elevation={3}>
						<Stack>
							<Typography variant="h5">Register</Typography>
							<TextField label="Name" />
							<TextField label="Email" />
							<TextField label="Password" />
							<TextField label="Phone number" />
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
