import {
	Typography,
	Grid,
	Card,
	Box,
	CardContent,
	CardMedia,
} from "@mui/material";
import React from "react";

import styles from "../styles/chatdisplaybox.module.css";
import UserList from "./UserList";
import staticImage from "../images/maxressquare.jpg";

const ChatDisplayBox = ({ chat }) => {
	// TODO: Add code for background image eventually
	return (
		<Grid container className={styles.chatDisplayBox}>
			{chat.map((currentChat) => {
				return (
					<Grid item xs={12} sm={6} md={4}>
						<Card elevation={3} className={styles.baseDiv}>
							<Box className={styles.cardLeft}>
								<CardContent className={styles.cardContent}>
									<Typography
										variant="h5"
										component="div"
										className={styles.chatTitle}
									>
										{currentChat.chatName}
									</Typography>
									<Typography
										variant="h7"
										component="div"
										className={styles.chatSubTitle}
									>
										{currentChat.chatDescription}
									</Typography>
									<UserList userList={currentChat.userList}></UserList>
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
			})}
		</Grid>
	);
};

export default ChatDisplayBox;
