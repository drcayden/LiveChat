import React, { useEffect, useState } from "react";

// Import container and component
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { useDispatch, useSelector } from "react-redux";
import { getChatFromId, getMessagesFromId } from "../../actions/chatActions";
import { selectChat, selectMessages } from "../../reducers/chatReducer";
import { selectToken, selectUser } from "../../reducers/authReducer";
import styles from "./styles/chatroom.module.css";
import VideoSection from "./VideoSection";
import ChatSection from "./ChatSection";
import { io } from "socket.io-client";
import { CHAT_RCVMSG_SUCCESS, CHAT_SNDMSG_SUCCESS } from "../../actions/types";
import { nanoid } from "nanoid";

const ENDPOINT = "http://localhost:3000";

const ChatRoom = () => {
	const token = useSelector(selectToken);

	let socket;
	let selectedChatCompare;

	socket = io(ENDPOINT, { query: { token } });

	const dispatch = useDispatch();
	const selectedChat = useSelector(selectChat);
	const selectedUser = useSelector(selectUser);

	const [connected, setConnected] = useState(false);
	const [chatId, setChatId] = useState("");

	useEffect(() => {
		setChatId(window.location.pathname.split("/")[2]);
	}, []);

	socket.on("message", ({ _id, parent_chat, sender, user, msg, date }) => {
		dispatch({
			type: CHAT_RCVMSG_SUCCESS,
			payload: {
				_id,
				parent_chat,
				sender,
				sender_name: user,
				content: msg,
				date,
			},
		});
		console.log(_id, parent_chat, sender, user, msg, date);
	});

	socket.on("notification", (data) => {
		console.log(data);
	});

	const joinRoom = () => {
		socket.emit(
			"joinRoom",
			{
				id: selectedUser._id,
				name: selectedUser.full_name,
				room: selectedChat._id,
			},
			(callRes) => {
				if (callRes === "success") {
					setConnected(true);
					console.log("Connected to room ", selectedChat._id);
				} else {
					alert(callRes);
				}
			}
		);
	};

	const sendMessage = (message) => {
		// socket.emit("sendMessage", { room: selectedChat._id, message });
		const msgObj = {
			id: "socket-".concat(nanoid(10)),
			room: selectedChat._id,
			message,
			date: new Date(),
		};

		socket.emit("sendMessage", msgObj);
		console.log(msgObj);
	};

	useEffect(() => {
		if (
			selectedUser &&
			selectedChat &&
			selectedUser !== {} &&
			selectedChat._id &&
			!connected
		) {
			joinRoom();
		}
	}, [selectedChat, selectedUser]);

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
				<ChatSection
					chat={selectedChat}
					chatId={chatId}
					sendSocketMessage={sendMessage}
				/>
			</Grid>
		</Grid>
	);
};

export default ChatRoom;
