import React, { useEffect, useState } from "react";

// Import container and component
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import { useDispatch } from "react-redux";
import { getChatFromId } from "../../actions/chatActions";
import { selectChat } from "../../reducers/chatReducer";

const ChatRoom = () => {
	const dispatch = useDispatch();
	const selectChat = useSelector(selectChat);

	const [chatId, setChatId] = useState("");
	useEffect(() => {
		setChatId(window.location.pathname.split("/")[2]);
	}, [chatId]);

	useEffect(() => {
		dispatch(getChatFromId(chatId));
	}, [chatId]);

	return (
		<div className="page">
			<Grid container>
				<Grid item>{chatId}</Grid>
			</Grid>
		</div>
	);
};

export default ChatRoom;
