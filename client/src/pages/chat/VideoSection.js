import React, { useEffect, useState } from "react";
import VideoSource from "./VideoSource";
import { Grid, Typography, TextField, IconButton, Icon } from "@mui/material";
import styles from "./styles/chatroom.module.css";
import { addUserToChat, removeUserFromChat } from "../../actions/chatActions";
import { useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toggleSidebar } from "../../actions/interfaceActions";

const VideoSection = ({ chat }) => {
	const dispatch = useDispatch();
	// const [addUserId, setAddUserId] = useState("");
	// const dispatch = useDispatch();
	// const addUser = () => {
	// 	// console.log(chatMessage);
	// 	console.log(chat);
	// 	if (chat?.users.includes(addUserId)) {
	// 		dispatch(removeUserFromChat(chat?._id, addUserId));
	// 		return;
	// 	}
	// 	dispatch(addUserToChat(chat?._id, [addUserId]));
	// };

	const [isAdmin, setIsAdmin] = useState(true);
	return (
		<Grid container item xs={12} className={styles.videoSection}>
			<Grid item xs={12} className={styles.video}>
				{/* <Grid item xs={12}>
					<div>
						<TextField
							type="text"
							label="add user"
							fullWidth
							onChange={(e) => setAddUserId(e.target.value)}
						></TextField>
					</div>
					<div>
						<IconButton
							aria-label="send"
							className={styles.sendButton}
							onClick={() => {
								addUser();
							}}
						>
							<FontAwesomeIcon icon="fa-solid fa-paper-plane" />
						</IconButton>
					</div>
				</Grid> */}
				{/* <VideoSource /> */}
			</Grid>
			<Grid item xs={12} className={styles.videoInfo}>
				<div className={styles.titles}>
					<Typography variant="h4">{chat?.chat_name}</Typography>
					<Typography variant="h6">{chat?.chat_description}</Typography>
				</div>
				<div className={styles.management}>
					{isAdmin && (
						<IconButton onClick={() => dispatch(toggleSidebar())}>
							<FontAwesomeIcon
								icon="fa-solid fa-users-gear"
								style={{ color: "#ffffff" }}
							/>
						</IconButton>
					)}
				</div>
			</Grid>
		</Grid>
	);
};

export default VideoSection;
