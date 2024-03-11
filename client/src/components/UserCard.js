import { Box, InputBase, Grid, Paper } from "@mui/material";
import React, { useState, useEffect } from "react";

function UserCard({
  name,
  location,
  certifications,
  skills,
  experience,
  relocate,
}) {
  const download = () => {
    console.log("download");
  };
  const view = () => {
    console.log("view");
  };
  return (
    <Paper sx={{ padding: "20px" }}>
      <Grid container>
        <Grid item xs={4}>
          <Box
            sx={{
              width: "150px",
              height: "150px",
              border: "1px solid grey",
              borderRadius: "30px",
            }}
          ></Box>
        </Grid>
        <Grid item xs={8}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box>
              <Box sx={{ fontSize: "24px", fontWeight: "500", color: "black" }}>
                {name}
              </Box>
              <Box>{location}</Box>
              <Box sx={{ fontWeight: "500" }}>
                Certifications:{certifications}
              </Box>
              <Box
                sx={{
                  padding: "10px",
                  borderRadius: "50px",
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                }}
                onClick={view}
              >
                View
              </Box>
            </Box>
            <Box>
              <Box>Skills:{skills}</Box>
              <Box>Experience:{experience}</Box>
              <Box sx={{ fontSize: "24px", fontWeight: "500", color: "black" }}>
                Salary Expectation:{experience}
              </Box>
              <Box>Willing to relocate:{relocate}</Box>
              <Box
                sx={{
                  padding: "10px",
                  background: "purple",
                  borderRadius: "50px",
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                }}
                onClick={download}
              >
                Download
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default UserCard;
