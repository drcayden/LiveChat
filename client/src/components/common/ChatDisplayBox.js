import { Grid, Card, Box, CardContent, CardMedia } from "@mui/material";
import React from "react";

import styles from "../styles/chatdisplaybox.module.css";
import UserList from "./UserList";
import staticImage from "../images/maxressquare.jpg";

const ChatDisplayBox = ({ chat }) => {
	return (
		<Grid container className={styles.chatDisplayBox}>
			{chat.map !== undefined ? (
				chat.map((currentChat) => {
					return (
						<Grid item xs={12} sm={6} md={4}>
							<Card
								elevation={3}
								className={styles.baseDiv}
								onClick={() => {
									console.log("card clicked");
								}}
							>
								<Box className={styles.cardLeft}>
									<CardContent className={styles.cardContent}>
										<h1 className={styles.chatTitle}>
											{currentChat.chat_name}
										</h1>
										{currentChat.chat_description ? (
											<h7 className={styles.chatSubTitle}>
												{currentChat.chat_description}
											</h7>
										) : (
											<h7 className={styles.chatSubTitle}>
												{/* No Description Available. <a href="#">Learn Why.</a> */}
											</h7>
										)}
										<UserList
											users={currentChat.users}
											publicity={currentChat.publicity}
										></UserList>
									</CardContent>
								</Box>
								<CardMedia
									className={styles.cardImage}
									component="img"
									image={staticImage}
									// sx={{ width: 151 }}
								></CardMedia>
							</Card>
						</Grid>
					);
				})
			) : (
				<p>Hold on</p>
			)}
		</Grid>
	);
};

export default ChatDisplayBox;
