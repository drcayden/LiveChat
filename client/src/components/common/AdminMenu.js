import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { IconButton } from '@mui/material';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useDispatch } from 'react-redux';
import { banUserFromChat, promoteUser } from '../../actions/chatActions';
import { selectChat } from '../../reducers/chatReducer';

export default function AdminMenu({user, chatId, sendNotification}) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const dispatch = useDispatch();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const onUserBan = () => {
    dispatch(banUserFromChat(chatId, user.id));
    handleClose();
  };
  const onPromote = () => {
    dispatch(promoteUser(chatId, user.id));
    sendNotification("ADMIN_CHANGE");
    handleClose();
  }


  return (
    <div>
      <IconButton
        id="admin-button"
        aria-controls={open ? 'admin-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        <FontAwesomeIcon icon="fa-solid fa-wrench" />
      </IconButton>
      <Menu
        id="admin-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'admin-button',
        }}
        // AnchorOrigin is where the menu is anchored to the button
        anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
        // TransformOrigin is where the menu is placed relative to the button
        transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
        }}
      >
        <MenuItem onClick={onUserBan}>Ban User</MenuItem>
        <MenuItem onClick={onPromote}>Transfer Ownership</MenuItem>
      </Menu>
    </div>
  );
}