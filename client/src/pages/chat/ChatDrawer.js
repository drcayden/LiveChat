import React, { useEffect } from "react";
import {
	Drawer,
	IconButton,
	Divider,
	Button,
	Paper,
	TextField,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import styles from "./styles/chatroom.module.css";
import { useSelector, useDispatch } from "react-redux";
import { selectIsSidebarOpen } from "../../reducers/interfaceReducer";
import { toggleSidebar } from "../../actions/interfaceActions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import UserList from "./UserList";

const ChatDrawer = ({activeUsers, sendNotification}) => {
	const dispatch = useDispatch();
	const open = useSelector(selectIsSidebarOpen);
	return (
		<Drawer
			variant="persistent"
			anchor="right"
			open={open || false}
			PaperProps={{
				sx: {
					height: "100%",
					top: 64,
					width: 260,
				},
			}}
		>
			<div>
				<IconButton onClick={() => dispatch(toggleSidebar())}>
					<ChevronRightIcon />
				</IconButton>
				<Divider />
				<UserList activeUsers={activeUsers} sendNotification={sendNotification}/>
			</div>
		</Drawer>
	);
};

export default ChatDrawer;
