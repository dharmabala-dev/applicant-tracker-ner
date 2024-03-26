import * as React from "react";
import { Box, Avatar, Typography } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";

export const Cards = ({ heading, value, component, info }) => {
  return (
    <Box sx={{ padding: "15px", background: "white" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ fontSize: "14px", color: "grey", mb: "10px" }}>
          {heading}
        </Box>
        <InfoIcon fontSize="small" />
      </Box>

      <Box sx={{ fontSize: "30px", color: "black" }}>{value}</Box>

      {component}
      <Box sx={{ height: "1px", background: "grey", m: "10px 0" }} />
      <Box sx={{ fontSize: "14px", color: "grey" }}>{info}</Box>
    </Box>
  );
};

export const RecentlyViewed = ({ name }) => {
  const array = name.split(" ");
  const avatar = array.map((str) => str.charAt(0)).join("");

  const colors = ["red", "cyan", "green", "brown", "pink"];

  return (
    <Box
      sx={{
        border: "0px solid red",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <Avatar
        sx={{
          height: 70,
          width: 70,
          bgcolor: colors[Math.floor(Math.random() * colors.length)],
        }}
      >
        {avatar}
      </Avatar>
      <Box sx={{ mt: "10px" }}>{name}</Box>
    </Box>
  );
};
