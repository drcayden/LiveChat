import { Typography, List, ListItem, IconButton, ListItemText } from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import { useSelector } from 'react-redux';
import { selectChat } from '../../reducers/chatReducer';
import { nanoid } from 'nanoid';

// const UserList = () => {
//   return (
//     <div>
//         <Typography>

//         </Typography>
//         {/* {JSX} */}
//     </div>
//   )
// }

const UserList = ({activeUsers}) => {
		const selectedChat = useSelector(selectChat);
    // console.log(activeUsers)
    return (
      <>
      <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
        {selectedChat.users?.map((value) => {
          return (
            <ListItem
              key={nanoid()}
              secondaryAction={
                <IconButton aria-label="settings">
                  <FontAwesomeIcon icon="fa-solid fa-wrench" />
                </IconButton>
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
          );
        })}
      </List>
      {/* <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
        {activeUsers & activeUsers?.map((value) => (
          <ListItem
            key={value}
            secondaryAction={
              <IconButton aria-label="settings">
                <FontAwesomeIcon icon="fa-solid fa-wrench" />
              </IconButton>
            }
          >
            <ListItemText primary={`${value.name}`} />
          </ListItem>
        ))}
      </List> */}
      </>
    );
  }

export default UserList