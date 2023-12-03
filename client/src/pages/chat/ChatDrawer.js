import React from "react";
import {
	Drawer,
	IconButton,
	Divider,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useSelector, useDispatch } from "react-redux";
import { selectIsSidebarOpen } from "../../reducers/interfaceReducer";
import { toggleSidebar } from "../../actions/interfaceActions";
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
