import React, { useState, useEffect } from "react";

import {
	Grid,
	Typography,
	IconButton,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	DialogTitle,
	Button,
	TextField,
	Checkbox,
	FormGroup,
	FormControlLabel,
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { selectUser } from "../../reducers/authReducer";
import ChatDisplayBox from "../../components/common/ChatDisplayBox";

import styles from "./styles/chats.module.css";
import {
	getAllPrivateChats,
	createNewChat,
	getAllPublicChats,
} from "../../actions/chatActions";
import {
	selectPrivateChats,
	selectPublicChats,
} from "../../reducers/chatReducer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CreateChatDialog from "../../components/common/CreateChatDialog";
import { setAlert } from "../../actions/alertActions";

const Chats = () => {
	const dispatch = useDispatch();
	const user = useSelector(selectUser);

	useEffect(() => {
		dispatch(getAllPrivateChats());
		dispatch(getAllPublicChats());
	}, []);

	// Private Chats
	const [privateChatList, setPrivateChatList] = useState([]);
	const privateChats = useSelector(selectPrivateChats);

	useEffect(() => {
		setPrivateChatList(privateChats);
	}, [privateChats]);

	// Public Chats
	const [publicChatList, setPublicChatList] = useState([]);
	const publicChats = useSelector(selectPublicChats);

	useEffect(() => {
		setPublicChatList(publicChats);
	}, [publicChats]);

	const [welcomeMessage, setWelcomeMessage] = useState("Welcome Back!");

	const [createChatOpen, setCreateChatOpen] = useState(false);

	const [chatName, setChatName] = useState("");
	const [chatDescription, setChatDescription] = useState("");
	const [chatPublicity, setChatPublicity] = useState(false);
	const [chatLiveStreamUrl, setChatLiveStreamURL] = useState("");

	const handleCCOpen = () => {
		setCreateChatOpen(true);
	};

	const handleCCClose = () => {
		setCreateChatOpen(false);
	};

	const handleCCSubmit = () => {
		if (chatName === "") {
			dispatch(setAlert("Chat name cannot be enpty!", 3000, "top-right", "error"));
			return;
		}
		if (chatLiveStreamUrl === "") {
			dispatch(setAlert("Live Stream URL cannot be enpty!", 3000, "top-right", "error"));
			return;
		}

		// https://www.youtube.com/watch?v=jfKfPfyJRdk
		// Make sure the url contains "youtube.com/watch?v="
		if (!chatLiveStreamUrl.includes("youtube.com/watch?v=")) {
			dispatch(setAlert("Only YouTube is allowed and should follow the form:\nwww.youtube.com/watch?v=XXXXXXXXXXX",
							  3000, "top-right", "error"));
			
			return;
		}

		dispatch(createNewChat(chatName, chatDescription, chatPublicity, chatLiveStreamUrl));
		handleCCClose();
	};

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

	return (
		<>
			<Grid container className={styles.chatsPage}>
				{/* Top information section - background yellow*/}
				<Grid item xs={12} className={styles.welcomeSection}>
					<Typography variant="h4">{welcomeMessage}</Typography>
					<div>
						<IconButton
							aria-label="join"
							className={styles.joinChat}
							onClick={() => handleCCOpen()}
							style={{ color: "white" }}
						>
							<FontAwesomeIcon
								icon="fa-solid fa-arrow-right-to-bracket"
								style={{ color: "white" }}
							/>
						</IconButton>
						<IconButton
							aria-label="create"
							className={styles.createChat}
							onClick={() => handleCCOpen()}
							style={{ color: "white" }}
						>
							<FontAwesomeIcon
								icon="fa-solid fa-plus"
								style={{ color: "white" }}
							/>
						</IconButton>
					</div>
				</Grid>
				{/* Private Chats */}
				<Grid item xs={12} className={styles.privateSection}>
					<Typography variant="h4">My Chats</Typography>
					{privateChatList && <ChatDisplayBox displayChats={privateChatList} />}
				</Grid>
				{/* Public Chats */}
				<Grid item xs={12} className={styles.publicSection}>
					<Typography variant="h4">Public Chats</Typography>
					{publicChatList && <ChatDisplayBox displayChats={publicChatList} />}
				</Grid>
			</Grid>
			<Dialog open={createChatOpen} onClose={handleCCClose}>
				<DialogTitle className={styles.dialogTitle}>Create a new chat!</DialogTitle>
				<DialogContent>
					<FormGroup>
						<TextField
							id="chat_name"
							label="Chat Name"
							required
							type="text"
							fullWidth
							variant="standard"
							onChange={(e) => setChatName(e.target.value)}
						/>
						<TextField
							id="chat_description"
							label="Description"
							type="text"
							fullWidth
							variant="standard"
							onChange={(e) => setChatDescription(e.target.value)}
						/>
						<TextField
							id="chat_live_stream_url"
							label="Live Stream URL"
							type="text"
							fullWidth
							required
							variant="standard"
							onChange={(e) => setChatLiveStreamURL(e.target.value)}
						/>
						<FormControlLabel
							control={<Checkbox />}
							label="Public"
							onChange={(e) => {
								setChatPublicity(e.target.checked);
							}}
						/>
					</FormGroup>
				</DialogContent>
				<DialogActions>
					<Button onClick={handleCCClose}>Cancel</Button>
					<Button onClick={handleCCSubmit}>Submit</Button>
				</DialogActions>
			</Dialog>
		</>
	);
};

export default Chats;
