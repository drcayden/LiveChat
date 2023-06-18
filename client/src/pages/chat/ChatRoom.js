import React, { useEffect, useState } from "react";

// Import container and component
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { useDispatch, useSelector } from "react-redux";
import { getChatFromId, getMessagesFromId } from "../../actions/chatActions";
import { selectChat, selectMessages } from "../../reducers/chatReducer";
import styles from "./styles/chatroom.module.css";
import VideoSection from "./VideoSection";
import ChatSection from "./ChatSection";

const ChatRoom = () => {
	const dispatch = useDispatch();
	const selectedChat = useSelector(selectChat);

	const [chatId, setChatId] = useState("");
	useEffect(() => {
		setChatId(window.location.pathname.split("/")[2]);
	}, []);

	useEffect(() => {
		if (chatId) {
			dispatch(getChatFromId(chatId));
			dispatch(getMessagesFromId(chatId));
		}
	}, [chatId]);

	return (
		<Grid container className={styles.chatRoom}>
			<Grid
				item
				xs={12}
				sm={7}
				md={8}
				lg={9}
				className={styles.videoSectionContainer}
			>
				<VideoSection chat={selectedChat} />
			</Grid>
			<Grid
				item
				xs={12}
				sm={5}
				md={4}
				lg={3}
				className={styles.chatSectionContainer}
			>
				<ChatSection chat={selectedChat} chatId={chatId} />
			</Grid>
		</Grid>
	);
};

export default ChatRoom;
