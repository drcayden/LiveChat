import React, { useState } from "react";

import { Grid, TextField, IconButton } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import styles from "./styles/chatroom.module.css";
import Message from "./Message";
import { selectMessages } from "../../reducers/chatReducer";
import { useDispatch, useSelector } from "react-redux";
import { sendMessageFromId } from "../../actions/chatActions";

const ChatSection = ({ chat, chatId }) => {
	const dispatch = useDispatch();
	const messages = useSelector(selectMessages);

	const [chatMessage, setChatMessage] = useState("");
	const sendMessage = () => {
		console.log(chatMessage);
		console.log(chatId);
		dispatch(sendMessageFromId(chatMessage, chatId));
	};

	return (
		<Grid container item xs={12} className={styles.chatSection}>
			<Grid item xs={12} className={styles.messages}>
				{messages?.map((message) => {
					return (
						<Message
							sender={message.sender}
							content={message.content}
							time={message.date}
							self={true}
							key={message._id}
						/>
					);
				})}
			</Grid>
			<Grid item xs={12} className={styles.inputMessage}>
				<div className={styles.textFieldSection}>
					<TextField
						type="text"
						label="Send a chat"
						fullWidth
						onChange={(e) => setChatMessage(e.target.value)}
					></TextField>
				</div>
				<div className={styles.sendButtonSection}>
					<IconButton
						aria-label="send"
						className={styles.sendButton}
						onClick={() => {
							sendMessage();
						}}
					>
						<FontAwesomeIcon icon="fa-solid fa-paper-plane" />
					</IconButton>
				</div>
			</Grid>
		</Grid>
	);
};

export default ChatSection;
