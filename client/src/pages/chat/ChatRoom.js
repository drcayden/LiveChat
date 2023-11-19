import React, { useEffect, useState } from "react";

// Import container and component
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { useDispatch, useSelector } from "react-redux";
import { addUserToChat, getChatFromId, getMessagesFromId } from "../../actions/chatActions";
import { selectChat, selectMessages, selectError, selectNotification } from "../../reducers/chatReducer";
import { selectToken, selectUser } from "../../reducers/authReducer";
import styles from "./styles/chatroom.module.css";
import VideoSection from "./VideoSection";
import ChatSection from "./ChatSection";
import ChatDrawer from "./ChatDrawer";
import { io } from "socket.io-client";
import { CHAT_RCVMSG_SUCCESS, CHAT_RCVNTF_SUCCESS, CHAT_SNDMSG_SUCCESS } from "../../actions/types";
import { nanoid } from "nanoid";
import { useNavigate } from "react-router-dom";


const ENDPOINT = "http://localhost:3000";

const ChatRoom = () => {
	const token = useSelector(selectToken);

	let socket;
	let selectedChatCompare;

	socket = io(ENDPOINT, { query: { token } });

	const dispatch = useDispatch();
	const selectedChat = useSelector(selectChat);
	const selectedUser = useSelector(selectUser);
	const selectedError = useSelector(selectError);
	const selectedNotification = useSelector(selectNotification);

	const [connected, setConnected] = useState(false);
	const [chatId, setChatId] = useState("");
	const [activeUsers, setActiveUsers] = useState([]);

	const navigate = useNavigate();

	// 1. Check the list of chats in the currently logged in user (Redux store)
	// Use selector to get the list of chats
	// 2. If the chat is not in the list (Component level logic),
	// Use the current chatID
	// then we want to add the chat to the list (API call in actions)

	useEffect(() => {
		setChatId(window.location.pathname.split("/")[2]);
	}, []);

	useEffect(() => {
		if (selectedChat.users) {
			let inChat = false;
			for (let i = 0; i < selectedChat.users.length; i++) {
				if (selectedChat.users[i].id === selectedUser._id) {
					inChat = true;
				}
			}

			if (!inChat) {
				// Call a route to add our user to the chat
				dispatch(addUserToChat(selectedChat._id, selectedUser._id))

				// TODO: Add the chat to our user's list of chats
			}
		}
	}, [selectedChat])

	useEffect(() => {
		if (selectedError.code === 404) {
			// return <Navigate to="/error/chatroomnotfound"/>
			navigate(`/error/chatroom/${chatId}/notfound/`);
		}
	}, [selectedError])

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
	});
	
	socket.on("notification", ({type, date}) => {
		// Console log the entire notification object
		dispatch({
			type: CHAT_RCVNTF_SUCCESS,
			payload: {type, date},
		});

	});

	// Socket event for connection and disconnection events from the room
	socket.on("usersListChanged", (users) => {
		if (users.users) {
			// Loop through all of users.users and append to an array
			// Call setActiveUsers with that array
			let userIds = [];
			users.users.forEach((user) => {
				userIds.push(user.id);
			});
			setActiveUsers(userIds);
		}
	});
	

	const joinRoom = (URLID) => {
		socket.emit(
			"joinRoom",
			{
				id: selectedUser._id,
				name: selectedUser.full_name,
				room: URLID,
			},
			(callRes) => {
				if (callRes.status === "success") {
					setConnected(true);
					let userIds = [];
					callRes.userList.forEach((user) => {
						userIds.push(user.id);
					});
					setActiveUsers(userIds);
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
			room: chatId,
			message,
			date: new Date(),
		};

		socket.emit("sendMessage", msgObj);
	};

	const sendNotification = (type) => {
		const notifObj = {
			room: chatId,
			type,
			date: new Date()
		};

		socket.emit("sendNotification", notifObj);
	}

	useEffect(() => {
		if (
			selectedUser &&
			selectedChat &&
			selectedUser._id &&
			selectedChat._id &&
			!connected
		) {
			joinRoom(window.location.pathname.split("/")[2]);
		}
	}, [selectedChat, selectedUser, chatId]);

	useEffect(() => {
		console.log("UseEffect triggered for selectedNotification");
		if (chatId) {
			console.log('Inside chatId if statement');
			dispatch(getChatFromId(chatId));
			dispatch(getMessagesFromId(chatId));
		}
	}, [chatId, selectedNotification]);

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
					<ChatDrawer activeUsers={activeUsers} sendNotification={sendNotification} />
			</Grid>
		</Grid>
	);
};

export default ChatRoom;
