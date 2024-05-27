
import React from 'react';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import OverflowTooltip from "../tooltip";

const RecentlyViewed = React.memo(({ name, color }) => {
    const array = name.split(" ");
    const avatar = array.map((str) => str.charAt(0)).join("");
    console.log("Name :", name);

    return (
        <Box
            sx={{
                border: "0px solid red",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                cursor: 'pointer'
            }}
        >
            <Avatar
                sx={{
                    height: 70,
                    width: 70,
                    bgcolor: color,
                }}
            >
                {avatar}
            </Avatar>
            <Box sx={{ m: '10px 0 0 0' }}>
                <OverflowTooltip title={name} length={18} fontSize="18px" />
            </Box>
        </Box>
    );
});

export default RecentlyViewed;