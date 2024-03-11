import React, { useState } from "react";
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
  const styledRoute = "Home";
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
        // background: "#8c1cea",
        background: "#F0F0F0",
        boxShadow: "1px 1px 5px 1px rgba(0,0,0,0.2)",
        // margin: "5vh 10px 5vh 20px",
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
          // alignItems: "center",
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
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <SpaceDashboardIcon style={{ color: "#8c1cea" }} />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              pl: "5px",
            }}
          >
            Dashboard
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <SearchIcon style={{ color: "#8c1cea" }} />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              pl: "5px",
            }}
          >
            Recent Searches
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <PeopleIcon style={{ color: "#8c1cea" }} />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              pl: "5px",
            }}
          >
            Candidates
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <CalendarMonthIcon style={{ color: "#8c1cea" }} />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              pl: "5px",
            }}
          >
            Upcoming Events
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.CONTACT)}
        >
          <InsightsIcon style={{ color: "#8c1cea" }} />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              pl: "5px",
            }}
          >
            Insights
          </Box>
        </Box>
        <Box
        sx={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
        }}
        onClick={() => onClickHandler("Results", routes?.RESULTS)}
      >
        <CalendarMonthIcon style={{ color: "#8c1cea" }} />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            pl: "5px",
          }}
        >
          Results
        </Box>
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
