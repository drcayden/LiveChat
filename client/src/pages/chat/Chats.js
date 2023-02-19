import React, { useState, useEffect } from "react";

import { Grid, Typography } from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { selectUser } from "../../reducers/authReducer";
import ChatDisplayBox from "../../components/common/ChatDisplayBox";

import styles from "./styles/chats.module.css";

const Chats = () => {
	const dispatch = useDispatch();
	const user = useSelector(selectUser);

	const [welcomeMessage, setWelcomeMessage] = useState("Welcome Back!");

	useEffect(() => {
		setWelcomeMessage(formatWelcomeMessage());
	}, [user]);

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

	const dummyData = [
		{
			chatName: "Chat Name",
			chatDescription: "Chat Description",
			userList: [
				{
					name: "User One",
				},
				{
					name: "User",
				},
				{
					name: "Cayden Dev",
				},
			],
		},
		{
			chatName: "Chat Name Two",
			chatDescription: "Chat Description Two",
			userList: [
				{
					name: "User One",
				},
			],
		},
		{
			chatName: "Chat Name Two",
			chatDescription: "Chat Description Two",
			userList: [
				{
					name: "User One",
				},
			],
		},
		{
			chatName: "Chat Name Two",
			chatDescription: "Chat Description Two",
			userList: [
				{
					name: "User One",
				},
			],
		},
		{
			chatName: "Chat Name Two",
			chatDescription: "Chat Description Two",
			userList: [
				{
					name: "User One",
				},
			],
		},
		{
			chatName: "Chat Name Two",
			chatDescription: "Chat Description Two",
			userList: [
				{
					name: "User One",
				},
			],
		},
	];

	return (
		<>
			<Grid container className={styles.chatsPage}>
				{/* Top information section - background yellow*/}
				<Grid item xs={12} className={styles.welcomeSection}>
					<Typography variant="h4">Welcome Message</Typography>
				</Grid>
				{/* Private Chats */}
				<Grid item xs={12} className={styles.privateSection}>
					<Typography variant="h4">Private Chats</Typography>
					<ChatDisplayBox chat={dummyData} />
				</Grid>
				{/* Public Chats */}
				<Grid item xs={12} className={styles.publicSection}>
					<Typography variant="h4">Public Chats</Typography>
					<ChatDisplayBox chat={dummyData} />
				</Grid>
			</Grid>
		</>
	);
};

export default Chats;
