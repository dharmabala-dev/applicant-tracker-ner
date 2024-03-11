import React from "react";
import { Grid, Typography, Box } from "@mui/material";
import DetachedSidebar from "../../components/sideBar";

function Template({ title, screen }) {
  return (
    <Box sx={{ display: "flex",position:'relative' }}>
      <DetachedSidebar />
      <Grid
        container
        // pl={15}
        // pr={4.875}
        // pt={'graph' ? (title ? 6.1 : 5.5) : ''}
        // pb="2rem" 
        sx={{
          display: "flex",
          flexDirection: "column",
          position:'absolute',
          left:'190px',
          padding:'30px 0 0 20px',
          height:'100vh',
          width:'calc(100vw - 190px)'

        }}
      >
        <Typography
          mb={3}
          sx={{
            fontSize: "32px",
            height: "auto",
            width: "fit-content",
            transition: "padding-left 0.3s ease-in-out",
          }}
          id="titleText"
        >
          {title}
        </Typography>
        <Grid sx={{ transition: "padding-left 0.3s ease-in-out" }}>
          {screen}
        </Grid>
      </Grid>
    </Box>
  );
}

export default Template;
