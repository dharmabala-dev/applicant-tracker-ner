import React from 'react';
import { Grid, Typography, Box } from '@mui/material';
import DetachedSidebar from '../../components/sideBar';

function Template({ title, screen }) {
    return (
        <div>
            <DetachedSidebar />
            <Grid
                container
                pl={15}
                pr={4.875}
                pt={'graph' ? (title ? 6.1 : 5.5) : ''}
                pb="2rem"
                sx={{ display: 'flex', flexDirection: 'column' }}
                height='100vh'
            >
                <Box height='50px' mb='10px'>
                    <Typography
                        sx={{
                            fontSize: '32px',
                            height: '50px',
                            width: 'fit-content',
                            transition: 'padding-left 0.3s ease-in-out'
                        }}
                        id="titleText"
                    >
                        {title}
                    </Typography>
                </Box>
                <Box sx={{ height: "calc(100% - 80px)", transition: 'padding-left 0.3s ease-in-out' }}>
                    {screen}
                </Box>
            </Grid>
        </div >
    );
}

export default Template;
