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

const ChatDrawer = ({activeUsers}) => {
	const dispatch = useDispatch();
	const open = useSelector(selectIsSidebarOpen);
	// console.log(activeUsers)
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
				{/* {
					activeUsers.map((user) => {
						return (
							<div>
								{user.name}
							</div>
						);
					})
				} */}
				<UserList activeUsers={activeUsers}/>
			</div>
		</Drawer>
	);
};

export default ChatDrawer;

// export default function PersistentDrawerRight() {
//   const theme = useTheme();
//   const [open, setOpen] = React.useState(false);

//   const handleDrawerOpen = () => {
//     setOpen(true);
//   };

//   const handleDrawerClose = () => {
//     setOpen(false);
//   };

//   return (
//     <Box sx={{ display: "flex" }}>
//       <CssBaseline />
//       <AppBar position="fixed" open={open}>
//         <Toolbar>
//           <Typography variant="h6" noWrap sx={{ flexGrow: 1 }} component="div">
//             Chat - () users online.
//           </Typography>
//           <IconButton
//             color="inherit"
//             aria-label="open drawer"
//             edge="end"
//             onClick={handleDrawerOpen}
//             sx={{ ...(open && { display: "none" }) }}
//           >
//             <MenuIcon />
//           </IconButton>
//         </Toolbar>
//       </AppBar>
//       <Main open={open}>
//         <DrawerHeader />
//         Hello World!
//       </Main>
//       <Drawer
//         sx={{
//           width: drawerWidth,
//           flexShrink: 0,
//           "& .MuiDrawer-paper": {
//             width: drawerWidth
//           }
//         }}
//         variant="persistent"
//         anchor="right"
//         open={open}
//       >
//         <DrawerHeader>
//           <IconButton onClick={handleDrawerClose}>
//             {theme.direction === "rtl" ? (
//               <ChevronLeftIcon />
//             ) : (
//               <ChevronRightIcon />
//             )}
//           </IconButton>
//         </DrawerHeader>
//         <Divider />
//       </Drawer>
//     </Box>
//   );
// }
