import * as React from "react";
import { Box, Avatar } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import OverflowTooltip from "./tooltip";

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

export const RecentlyViewed = ({ name, color, clickHandler }) => {
  const array = name.split(" ");
  const avatar = array.map((str) => str.charAt(0)).join("");

  return (
    <Box
      onClick={clickHandler}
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
        {avatar?.slice(0, 2)?.toUpperCase()}
      </Avatar>
      <Box sx={{ m: '10px 0 0 0' }}>
        <OverflowTooltip title={name} length={18} fontSize="18px" />
      </Box>
    </Box>
  );
};
