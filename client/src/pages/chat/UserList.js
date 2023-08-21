import { Typography, List, ListItem, IconButton, ListItemText } from '@mui/material'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'

// const UserList = () => {
//   return (
//     <div>
//         <Typography>

//         </Typography>
//         {/* {JSX} */}
//     </div>
//   )
// }

const UserList = (UserList) => {
    return (
      <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
        {[1, 2, 3, 4, 5, 6].map((value) => (
          <ListItem
            key={value}
            secondaryAction={
              <IconButton aria-label="settings">
                <FontAwesomeIcon icon="fa-solid fa-wrench" />
              </IconButton>
            }
          >
            <ListItemText >
                { value % 2 === 0 
                    ? <FontAwesomeIcon icon="fa-solid fa-circle" style={{color: "#57e389",}} />
                    : <FontAwesomeIcon icon="fa-solid fa-circle" style={{color: "#5e5c64",}} />
                }
            </ListItemText>
            <ListItemText primary={`Line item ${value}`} />
          </ListItem>
        ))}
      </List>
    );
  }

export default UserList