import React, {useState, useEffect} from "react";
import { useSelector } from "react-redux";
import { selectChat } from "../../reducers/chatReducer";
import YouTube from "react-youtube";

import styles from "./styles/videosource.module.css";

const VideoSource = () => {
	const selectedChat = useSelector(selectChat);

	const [videoId, setVideoId] = useState("");

	useEffect(() => {
		if(selectedChat.livestream_url) {
			setVideoId(selectedChat.livestream_url.split("youtube.com/watch?v=")[1].substring(0, 11));
		}
	}, [selectedChat])

	const options = {
		playerVars: {
			autoplay: 1,
		  	controls: 0,
			disablekb: 1,
			rel: 0,
		},
	};

	// const playerOnReady = (e) => {
	// 	e.target.playVideo();
	// }

	// const playerOnClick = (e) => {
	// 	e.preventDefault();
	// }

	return (
		<>
			{videoId
				? <YouTube videoId={videoId} opts={options} id="video" className={styles.ytPlayer} iframeClassName={styles.iframeYtPlayer}/>
				: <h1>There is no video to show.</h1>
			}
		</>
	);
};

export default VideoSource;
