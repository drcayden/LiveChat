import React, { useEffect, useState } from "react";

// Import container and component
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { useDispatch, useSelector } from "react-redux";
import { getChatFromId, getMessagesFromId } from "../../actions/chatActions";
import { selectChat, selectMessages } from "../../reducers/chatReducer";
import { selectUser } from "../../reducers/authReducer";
import styles from "./styles/chatroom.module.css";
import VideoSection from "./VideoSection";
import ChatSection from "./ChatSection";
import { io } from "socket.io-client";
import { CHAT_SNDMSG_SUCCESS } from "../../actions/types";

const ENDPOINT = "http://localhost:3000";

const ChatRoom = () => {
	let socket;
	let selectedChatCompare;

	const dispatch = useDispatch();
	const selectedChat = useSelector(selectChat);
	const selectedUser = useSelector(selectUser);

	const [chatId, setChatId] = useState("");
	useEffect(() => {
		setChatId(window.location.pathname.split("/")[2]);
	}, []);

	useEffect(() => {
		socket = io(ENDPOINT);
		socket.on("Message Received", (messageReceived) => {
			// if (!chatId || chatId !== messageReceived._id) return;
			console.log("Message Received", messageReceived);
			dispatch({
				type: CHAT_SNDMSG_SUCCESS,
				payload: messageReceived,
			});
			console.log(messageReceived);
		});
		socket.on("joinChat", (chatRoomId) => {
			console.log(chatRoomId);
			console.log("JOINCHAT OK");
		});
		socket.on("setup", (userData) => {
			console.log(userData.chatRoomId, "joined");
		});
	});

	useEffect(() => {
		if (selectedUser) {
			socket.emit("setup", selectedUser);
			console.log("Current User: ", selectedUser.full_name, "joined");
		}
		if (chatId) {
			dispatch(getChatFromId(chatId));
			dispatch(getMessagesFromId(chatId));

			socket.emit("joinChat", selectedChat._id);
		}
	}, [selectedUser, chatId]);

	const sendSocketMessage = (data) => {
		socket.emit("newMessage", data);
		console.log("New");
		socket.emit("newTyping");
	};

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
				<ChatSection
					chat={selectedChat}
					chatId={chatId}
					sendSocketMessage={sendSocketMessage}
				/>
			</Grid>
		</Grid>
	);
};

export default ChatRoom;
