import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { IconButton, List, ListItem, ListItemText } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';



import { nanoid } from 'nanoid';
import { useSelector } from 'react-redux';
import { selectChat } from '../../reducers/chatReducer';
import BasicMenu from '../../components/common/AdminMenu';
const UserList = ({activeUsers}) => {
		const selectedChat = useSelector(selectChat);


    
    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
      console.log(event.currentTarget);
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
                <BasicMenu></BasicMenu>
              }
            >
              {/* {console.log(value)} */}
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