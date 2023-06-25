import { Grid, Card, Box, CardContent, CardMedia } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

import styles from "../styles/chatdisplaybox.module.css";
import UserList from "./UserList";
import staticImage from "../images/maxressquare.jpg";

const ChatDisplayBox = ({ displayChats }) => {
	return (
		<Grid container className={styles.chatDisplayBox}>
			{displayChats.map((currentChat) => {
				return (
					<Grid item xs={12} sm={6} md={4} key={currentChat._id}>
						<Link to={`/chatroom/${currentChat._id}`}>
							<Card elevation={3} className={styles.baseDiv}>
								<Box className={styles.cardLeft}>
									<CardContent className={styles.cardContent}>
										<h1 className={styles.chatTitle}>
											{currentChat.chat_name}
										</h1>
										{currentChat.chat_description ? (
											<h6 className={styles.chatSubTitle}>
												{currentChat.chat_description}
											</h6>
										) : (
											<h6 className={styles.chatSubTitle}>
												{/* No Description Available. <a href="#">Learn Why.</a> */}
											</h6>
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
						</Link>
					</Grid>
				);
			})}
		</Grid>
	);
};

export default ChatDisplayBox;
