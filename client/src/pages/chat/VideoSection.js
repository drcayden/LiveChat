import React from "react";
import VideoSource from "./VideoSource";
import { Grid, Typography } from "@mui/material";
import styles from "./styles/chatroom.module.css";

const VideoSection = ({ chat }) => {
	return (
		<Grid container item xs={12} className={styles.videoSection}>
			<Grid item xs={12} className={styles.video}>
				{/* <VideoSource /> */}
			</Grid>
			<Grid item xs={12} className={styles.videoInfo}>
				<Typography variant="h4">{chat?.chat_name}</Typography>
				<Typography variant="h6">{chat?.chat_description}</Typography>
			</Grid>
		</Grid>
	);
};

export default VideoSection;
