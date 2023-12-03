import React from "react";
import VideoSource from "./VideoSource";
import { Grid, Typography, IconButton, } from "@mui/material";
import styles from "./styles/chatroom.module.css";
import { useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { toggleSidebar } from "../../actions/interfaceActions";

const VideoSection = ({ chat }) => {
	const dispatch = useDispatch();

	return (
		<Grid container item xs={12} className={styles.videoSection}>
			<Grid item xs={12} className={styles.video}>
				<VideoSource />
			</Grid>
			<Grid item xs={12} className={styles.videoInfo}>
				<div className={styles.titles}>
					<Typography variant="h4">{chat?.chat_name}</Typography>
					<Typography variant="h6">{chat?.chat_description}</Typography>
				</div>
				<div className={styles.management}>
					<IconButton onClick={() => dispatch(toggleSidebar())}>
						<FontAwesomeIcon
							icon="fa-solid fa-users-gear"
							style={{ color: "#ffffff" }}
						/>
					</IconButton>
				</div>
			</Grid>
		</Grid>
	);
};

export default VideoSection;
