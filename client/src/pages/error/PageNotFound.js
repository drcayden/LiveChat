import { Typography } from "@mui/material";
import React from "react";

const PageNotFound = () => {
	const chatNotFound = <>
		<p>The chat never or no longer exists</p>
	</>

	const notAChat = <>
		<p>You or your kid enter some random address in that adress bar.</p>
		<p>If you did it and you were using it as a search bar, its your fault; LiveChat is NOT ChatGBT</p>
	</>

	return (
		<div className="page">
			<center><Typography variant="h1">404</Typography></center>
			<center><Typography variant="h2">Not Found</Typography></center>
			{window.location.href.substring("/chatroom/") && window.location.href.length === 71
				? chatNotFound
				: notAChat
			}
		</div>
	);
};

export default PageNotFound;
