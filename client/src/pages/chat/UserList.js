import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { IconButton, List, ListItem, ListItemText } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { nanoid } from 'nanoid';
import { useSelector } from 'react-redux';
import AdminMenu from '../../components/common/AdminMenu';
import { selectChat, selectNotification } from '../../reducers/chatReducer';
import { selectUser } from '../../reducers/authReducer';


const UserList = ({activeUsers, sendNotification}) => {
		const selectedChat = useSelector(selectChat);
		const selectedUser = useSelector(selectUser);
    const selectedNotification = useSelector(selectNotification);

    const [isAdmin, setIsAdmin] = React.useState(false);

    React.useEffect(() => {
      if (selectedChat && selectedUser) {
        if (selectedChat.chat_admin === selectedUser._id) {
					setIsAdmin(true);
					return;
				}
        setIsAdmin(false);
      }
		}, [selectedChat, selectedUser, selectedNotification]);

    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    return (
      <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
        {selectedChat.users?.map((value) => {
          return (
            <>
            <ListItem
              key={nanoid()}


              secondaryAction={
                isAdmin && value.id != selectedUser._id 
                  ? <AdminMenu sendNotification={sendNotification} user={value} chatId={selectedChat._id} />
                  : null
            }
            >
              <ListItemText >
                  { activeUsers?.includes(value.id) 
                      ? <FontAwesomeIcon icon="fa-solid fa-circle" style={{color: "#57e389",}} />
                      : <FontAwesomeIcon icon="fa-solid fa-circle" style={{color: "#5e5c64",}} />
                  }
              </ListItemText>
              <ListItemText primary={`${value.user_name}`} />
            </ListItem>
        </>
          );
        })}
      </List>
    );
  }

export default UserList