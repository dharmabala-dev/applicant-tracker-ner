import { Box, InputBase, Grid, Paper, Tooltip } from "@mui/material";
import React, { useState, useEffect } from "react";
import OverflowTooltip from "./tooltip";

function UserCard({
  name,
  location,
  skills,
  experience,
  width,
  roles,
  email,
  phone,
  viewHandler,
  downloadHandler
}) {
  function getAvatarText(inputString) {
    let words = inputString?.split(" ");
    let result = [];
    words?.forEach((word) => {
      result?.push(word?.substring(0, 1));
    });
    return result?.join(" ")?.slice(0, 3)?.toUpperCase() || '-';
  }
  const download = () => {
    downloadHandler();
  };
  const view = () => {
    viewHandler();
  };
  return (
    <Paper sx={{ padding: "20px", width: width }}>
      <Grid container>
        <Grid item xs={3}>
          <Box
            sx={{
              width: "150px",
              height: "150px",
              border: "1px solid grey",
              borderRadius: "30px",
              display: "grid",
              placeItems: "center",
              fontSize: "40px",
            }}
          >
            {getAvatarText(name)}
          </Box>
        </Grid>
        <Grid item xs={9}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box
              sx={{
                width: "45%",
                overflow: "hidden",
                textOverflow: "ellipsis",
                display:'flex',
                justifyContent:'flex-end',
                flexDirection:'column'
              }}
            >
              <Box
                sx={{
                  fontSize: "24px",
                  fontWeight: "500",
                  color: "black",
                  mb: "10px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {name}
              </Box>
              <Box sx={{ mb: "5px" }}>{<OverflowTooltip title={location || "-"} length={40}/>}</Box>
              <Box sx={{ fontWeight: "500", mb: "10px", display: "flex" }}>
                <Box>Roles:</Box>
                {roles?.map((role, index) => (
                  <Box sx={{ whiteSpace: "nowrap", display: "flex" }} key={index}>
                    {role} {index !== skills.length - 1 && <Box>,</Box>}
                  </Box>
                ))}
              </Box>
              <Box
                sx={{
                  padding: "10px",
                  borderRadius: "50px",
                  display: "grid",
                  placeItems: "center",
                  color: "black",
                  border: "1px solid black",
                  marginTop: "20px",
                  cursor: "pointer",
                  width:'150px',
                  '&:hover': {
                    background: "#e6e6fa"
                  }
                }}
                onClick={view}
              >
                View
              </Box>
            </Box>
            <Box
              sx={{
                width: "45%",
                overflow: "hidden",
                display:'flex',
                justifyContent:'flex-end',
                flexDirection:'column'
              }}
            >
              <Box sx={{ mb: "5px", display: "flex" }}>
                <Box>Skills:</Box>
                {skills?.map((skill, index) => (
                  <Box sx={{ display: "flex", whiteSpace: "nowrap" }} key={index}>
                    {skill?.name}
                    {index !== skills.length - 1 && <Box>,</Box>}
                  </Box>
                ))}
              </Box>
              <Box sx={{ mb: "5px" }}>Experience:{experience} years</Box>
              <Box
                sx={{
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "black",
                  mb: "5px",
                  display:'flex'
                }}
              >
                Email:{<OverflowTooltip title={email || "-"} length={40}/>}
              </Box>
              <Box sx={{ mb: "5px" ,display:'flex'}}>Phone:{<OverflowTooltip title={phone || "-"} length={40}/>}</Box>
              <Box
                sx={{
                  padding: "10px",
                  background: "purple",
                  borderRadius: "50px",
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  cursor: "pointer",
                  margin:'12px 0 0 0',
                  width:'150px',
                  '&:hover': {
                    background: "rgb(180,52,260)"
                  }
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
