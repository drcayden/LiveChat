import React from 'react'

// Import container and component
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';

const ChatRoom = () => {
    return (
        <Container>
            <Grid container>
                <Grid item xs={12} sm={6} md={7} lg={8} xl={9} style={{ backgroundColor: 'red', height: '92vh' }}>Left</Grid>
                <Grid item xs={12} sm={6} md={5} lg={4} xl={3} style={{ backgroundColor: 'green', height: '92vh' }}>Right</Grid>
            </Grid>
        </Container>
    )
}

export default ChatRoom
