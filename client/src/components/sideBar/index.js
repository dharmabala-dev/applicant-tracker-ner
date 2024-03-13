import React, { useState, useEffect } from "react";
import { Box, Paper, Grid, Typography } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import "./style.css";
import HomeIcon from "../../assets/icons/home.svg";
import Icon from "../iconButton";
import routes from "../../constants/routes.json";
import SettingsIcon from "@mui/icons-material/Settings";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import SpaceDashboardIcon from "@mui/icons-material/SpaceDashboard";
import SearchIcon from "@mui/icons-material/Search";
import PeopleIcon from "@mui/icons-material/People";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import InsightsIcon from "@mui/icons-material/Insights";

const DetachedSidebar = () => {
  // Below styled route is hard coded and must be changed to a location value coming from local storage or url
  // const styledRoute = "Home";
  const location = useLocation();
  const [selected, setSelected] = useState("");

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

  useEffect(() => {
    // setSelected(location.pathname.substring(1));
    setSelected(location.pathname.substring(1));

    console.log("/Home.slice(1)", "/Home".slice(1));
  }, [location.pathname]);

  return (
    <Paper
      square
      className="sidebar"
      data-testid="navbar"
      sx={{
        background: "#8c1cea",
        boxShadow: "1px 1px 5px 1px rgba(0,0,0,0.2)",
        borderRadius: "8px",
        zIndex: 111,
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems:'center',
          justifyContent: "space-evenly",
          height: "100%",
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
            // clickHandler={() => {
            //   console.log("Hello");
            // }}
          />
        </Grid>
        <Box
          className={
            !checkSelected(routes?.CONTACT) ? "iconActive" : "iconSelected"
          }
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <SpaceDashboardIcon style={{ color: "white" }} />
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <SearchIcon style={{ color: "white" }} />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <PeopleIcon style={{ color: "white" }} />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <CalendarMonthIcon style={{ color: "white" }} />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <InsightsIcon style={{ color: "white" }} />
        </Box>
        <Box
        className={
          !checkSelected(routes?.RESULTS) ? "iconActive" : "iconSelected"
        }
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Results", routes?.RESULTS)}
        >
          <CalendarMonthIcon style={{ color: "white" }} />
        </Box>
      </Box>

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
