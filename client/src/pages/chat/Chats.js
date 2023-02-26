import React, { useState, useEffect } from "react";

import { Grid, Typography } from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { selectUser } from "../../reducers/authReducer";
import ChatDisplayBox from "../../components/common/ChatDisplayBox";

import styles from "./styles/chats.module.css";
import { getAllChats } from "../../actions/chatActions";
import { selectChats } from "../../reducers/chatReducer";

const Chats = () => {
	const dispatch = useDispatch();
	const user = useSelector(selectUser);
	const chat = useSelector(selectChats);

	const [chatList, setChatList] = useState([]);

	const [welcomeMessage, setWelcomeMessage] = useState("Welcome Back!");

	useEffect(() => {
		dispatch(getAllChats());
	}, []);

	useEffect(() => {
		setWelcomeMessage(formatWelcomeMessage());
	}, [user]);

	useEffect(() => {
		if (chat.chats !== undefined) {
			setChatList(chat.chats);
			console.log("cwyidy");
		}
		console.log(chatList);
		console.log(chat.chats);
	}, [chat]);

	const formatWelcomeMessage = () => {
		if (!user) return "Welcome Back!";
		const date = new Date();

		if (date.getHours() < 12) {
			return `Good morning, ${user.full_name}`;
		}
		if (date.getHours() < 17) {
			return `Good afternoon, ${user.full_name}`;
		}
		if (date.getHours() < 20) {
			return `Good evening, ${user.full_name}`;
		}

		return `Good night, ${user.full_name}`;
	};

	return (
		<>
			<Grid container className={styles.chatsPage}>
				{/* Top information section - background yellow*/}
				<Grid item xs={12} className={styles.welcomeSection}>
					<Typography variant="h4">Welcome Message</Typography>
				</Grid>
				{/* Private Chats */}
				<Grid item xs={12} className={styles.privateSection}>
					<Typography variant="h4">My Chats</Typography>
					<ChatDisplayBox chat={chatList} />
				</Grid>
				{/* Public Chats */}
				<Grid item xs={12} className={styles.publicSection}>
					<Typography variant="h4">Public Chats</Typography>
					{/* <ChatDisplayBox chat={} /> */}
				</Grid>
			</Grid>
		</>
	);
};

export default Chats;
