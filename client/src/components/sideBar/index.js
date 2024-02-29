import React, { useState } from "react";
import { Box, Paper, Grid, Typography } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import "./style.css";
import HomeIcon from "../../assets/icons/home.svg";
import Icon from "../iconButton";
import routes from "../../constants/routes.json";
import SettingsIcon from "@mui/icons-material/Settings";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";

const DetachedSidebar = () => {
    // Below styled route is hard coded and must be changed to a location value coming from local storage or url
    const styledRoute = 'Home';
    const [selected, setSelected] = useState(styledRoute);

  const navigate = useNavigate();

  const checkSelected = (page) => {
    const pageText = page?.slice(1);
    const isSelected = selected === pageText || selected?.startsWith(pageText);
    return isSelected;
  };
  const onClickHandler = (value, path) => {
    console.log("value", value);
    setSelected(value);
    navigate(path);
  };

  return (
    <Paper
      square
      className="sidebar"
      data-testid="navbar"
      sx={{
        background: "#8c1cea",
        boxShadow: "1px 1px 5px 1px rgba(0,0,0,0.2)",
        margin: "5vh 10px 5vh 20px",
        borderRadius: "8px",
        zIndex: 111,
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Grid container mt={2} justifyContent="center">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-evenly",
          }}
        >
          <Grid
            id="homepage"
            elevation={0}
            className={
              !checkSelected(routes?.HOME) ? "iconActive" : "iconSelected"
            }
            marginTop={2}
            pt={0.3}
            onClick={() => onClickHandler("Home", routes?.HOME)}
            sx={{ cursor: "pointer" }}
          >
            <Icon
              padding="1px 0px 0px 0px"
              className="iconProp"
              src={HomeIcon}
              status={selected === "Home" ? "active" : ""}
              alt="homeIcon"
              type="pointer"
              clickHandler={() => {
                console.log("Hello");
              }}
            />
          </Grid>
          <Box sx={{ mt: "30px", cursor: "pointer" }}>Upload</Box>
          <Box sx={{ cursor: "pointer" }}>Dashboard</Box>
          <Box sx={{ cursor: "pointer" }}>Table</Box>
          <Box sx={{ cursor: "pointer" }}>Results</Box>
        </Box>
      </Grid>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "20%",
          justifyContent: "space-evenly",
        }}
      >
        <SettingsIcon />
        <PowerSettingsNewIcon />
      </Box>
    </Paper>
  );
};

export default DetachedSidebar;
