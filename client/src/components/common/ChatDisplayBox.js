import { Typography, Grid } from "@mui/material";
import React from "react";

import styles from "../styles/chatdisplaybox.module.css";
import UserList from "./UserList";

const ChatDisplayBox = ({ chat }) => {
	// TODO: Add code for background image eventually
	return (
		<Grid container className={styles.chatDisplayBox}>
			{chat.map((currentChat) => {
				return (
					<Grid item xs={12} sm={6} md={4}>
						<div className={styles.baseDiv}>
							<h1 className={styles.chatTitle}>{currentChat.chatName}</h1>
							<p className={styles.chatSubTitle}>
								{currentChat.chatDescription}
							</p>
							<UserList userList={currentChat.userList}></UserList>
						</div>
					</Grid>
				);
			})}
		</Grid>
	);
};

export default ChatDisplayBox;
