import { Typography } from "@mui/material";
import React from "react";

const PageNotFound = () => {
	return (
		<div className="page">
			<Typography variant="h4">
				Opps! You just hit a 404 Page Not Found!
			</Typography>
			<Typography variant="h5">Check:</Typography>
			<Typography variant="h5">Did you misspell the address?</Typography>
		</div>
	);
};

export default PageNotFound;
