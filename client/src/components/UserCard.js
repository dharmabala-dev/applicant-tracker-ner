import { Box, InputBase, Grid, Paper } from "@mui/material";
import React, { useState, useEffect } from "react";

function UserCard({
  name,
  location,
  certifications,
  skills,
  experience,
  relocate,
  width
}) {
  const download = () => {
    console.log("download");
  };
  const view = () => {
    console.log("view");
  };
  return (
    <Paper sx={{ padding: "20px",width:width }} >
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
              <Box sx={{ fontSize: "24px", fontWeight: "500", color: "black",mb:'10px' }}>
                {name}
              </Box>
              <Box sx={{mb:'5px'}}>{location}</Box>
              <Box sx={{ fontWeight: "500" ,mb:'10px'}}>
                Certifications:{certifications}
              </Box>
              <Box
                sx={{
                  padding: "10px",
                  borderRadius: "50px",
                  display: "grid",
                  placeItems: "center",
                  color: "black",
                  border: "1px solid black",
                  marginTop:'20px'
                }}
                onClick={view}
              >
                View
              </Box>
            </Box>
            <Box>
              <Box sx={{mb:'5px'}}>Skills:{skills}</Box>
              <Box sx={{mb:'5px'}}>Experience:{experience}</Box>
              <Box sx={{ fontSize: "24px", fontWeight: "500", color: "black",mb:'5px' }}>
                Salary Expectation:{experience}
              </Box>
              <Box sx={{mb:'5px'}}>Willing to relocate:{relocate}</Box>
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
