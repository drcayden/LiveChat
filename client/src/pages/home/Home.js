import React from "react";
import Container from "@mui/material/Container";
import { Button } from "@mui/material";
import { setAlert } from "../../actions/alertActions";
import { useDispatch } from "react-redux";
import { useSnackbar } from "notistack";

const Home = () => {
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();

	return (
		<div className="page">
			<Button onClick={() => dispatch(setAlert('Your password failed you', 5000, 'bottom-left', 'error'))}>5 Button</Button>
			<Button onClick={() => dispatch(setAlert('Loggged in successfully.', 10000, 'top-right', 'info'))}>10 Button</Button>
		</div>
	);
};

export default Home;
