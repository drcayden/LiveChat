import React, { useState, useRef, useEffect } from "react";

import { Grid, TextField, IconButton } from "@mui/material";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import styles from "./styles/chatroom.module.css";
import Message from "./Message";
import { selectMessages } from "../../reducers/chatReducer";
import { selectUser } from "../../reducers/authReducer";
import { useDispatch, useSelector } from "react-redux";
import { sendMessageFromId } from "../../actions/chatActions";
import ChatDrawer from "./ChatDrawer";

import moment from "moment";

const ChatSection = ({ chat, chatId, sendSocketMessage }) => {
	const dispatch = useDispatch();

	const messages = useSelector(selectMessages);
	const currentUser = useSelector(selectUser);

	const bottomRef = useRef(null);

	let relativeTime;
	let changed;
	let messageUser;

	useEffect(() => {
		bottomRef.current.scrollIntoView({ behavior: "smooth" });
	}, [messages]);

	const [message, setChatMessage] = useState("");

	const sendMessage = () => {
		if (message === "") return;
		dispatch(sendMessageFromId(message.substring(0, 500), chatId));
		sendSocketMessage(message.substring(0, 500));
		setChatMessage("");
	};

	return (
		<Grid container item xs={12} className={styles.chatSection}>
			<Grid item xs={12} className={styles.messages}>
				{messages?.map((message) => {
					changed = false;
					if (relativeTime !== moment(message.date).calendar()) {
						relativeTime = moment(message.date).calendar();
						changed = true;
					}

					if (messageUser !== message.sender) {
						messageUser = message.sender;
						changed = true;
					}
					return (
						<Message
							sender={message.sender_name}
							content={message.content}
							time={changed ? relativeTime : null}
							self={message.sender === currentUser._id}
							key={message._id}
						/>
					);
				})}

				<div ref={bottomRef}></div>
			</Grid>
			<Grid item xs={12} className={styles.inputMessage}>
				<div className={styles.textFieldSection}>
					<TextField
						type="text"
						label="Send a chat"
						fullWidth
						inputProps={{ maxLength: 500 }}
						onChange={(e) => setChatMessage(e.target.value)}
						value={message}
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
