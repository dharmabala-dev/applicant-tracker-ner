import React from "react";
import { Grid, Typography, Box } from "@mui/material";
import DetachedSidebar from "../../components/sideBar";

function Template({ title, screen }) {
  return (
    <Box sx={{ display: "flex",position:'relative' }}>
      <DetachedSidebar />
      <Grid
        container
        sx={{
          display: "flex",
          flexDirection: "column",
          position:'absolute',
          left:'110px',
          padding:'30px 0 0 20px',
          height:'100vh',
          width:'calc(100vw - 110px)',
          border:'1px solid blue'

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
