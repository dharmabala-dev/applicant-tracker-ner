import React, { useState } from "react";
import { Paper, Grid, Box, Tooltip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./style.css";
import HomeIcon from "../../assets/icons/home.svg";
import UploadIcon from "../../assets/icons/upload.svg";
import SearchIcon from "../../assets/icons/search.svg";
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import Icon from "../iconButton";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";

import InsightsIcon from "@mui/icons-material/Insights";
import routes from "../../constants/routes.json";
import { useMsal } from "@azure/msal-react";

const DetachedSidebar = () => {
  // Below styled route is hard coded and must be changed to a location value coming from local storage or url
  const styledRoute = "Home";
  const [selected, setSelected] = useState(styledRoute);
  const { instance } = useMsal();

  let activeAccount;

  if (instance) {
    activeAccount = instance.getActiveAccount();
  }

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

  const handleLogoutPopup = () => {
    instance
      .logoutPopup({
        mainWindowRedirectUri: "/", // redirects the top level app after logout
        account: instance.getActiveAccount(),
      })
      .catch((error) => console.log(error));
  };

  return (
    <Paper
      square
      className="sidebar"
      data-testid="navbar"
      sx={{
        background: "#8c1cea",
        boxShadow: "1px 1px 5px 1px rgba(0,0,0,0.2)",
        // margin: "30px 20px",
        borderRadius: "8px",
        zIndex: 111,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "100%",
        }}
      >
        <Tooltip title="Home" placement="right">
          <Grid
            id="homepage"
            elevation={0}
            className={
              !checkSelected(routes?.HOME) ? "iconActive" : "iconSelected"
            }
            marginTop={2}
            pt={0.3}
            onClick={() => onClickHandler("Home", routes?.HOME)}
            sx={{ cursor: "pointer", marginBottom: "30px" }}
          >
            <Icon
              padding="1px 0px 0px 0px"
              className="iconProp"
              src={HomeIcon}
              status={selected === "Home" ? "active" : ""}
              alt="homeIcon"
              type="pointer"
            />
          </Grid>
        </Tooltip>
        {/* <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onClickHandler("Dashboard", routes?.RESULTS)}
        >
          <InsightsIcon style={{ color: "white" }} />
        </Box> */}
        <Tooltip title="Upload" placement="right">
          <Grid
            id="uploadpage"
            elevation={0}
            className={
              !checkSelected(routes?.UPLOAD) ? "iconActive" : "iconSelected"
            }
            marginTop={2}
            pt={0.3}
            onClick={() => onClickHandler("Upload", routes?.UPLOAD)}
            sx={{ cursor: "pointer" }}
          >
            <Icon
              padding="1px 0px 0px 0px"
              className="iconProp"
              src={UploadIcon}
              status={selected === "Upload" ? "active" : ""}
              alt="uploadIcon"
              type="pointer"
              // clickHandler={() => {
              //   console.log("Hello");
              // }}
            />
          </Grid>
        </Tooltip>

        <Tooltip title="Results" placement="right">
          <Grid
            id="uploadpage"
            elevation={0}
            className={
              !checkSelected(routes?.SEARCHRESULT)
                ? "iconActive"
                : "iconSelected"
            }
            marginTop={2}
            pt={0.3}
            onClick={() => onClickHandler("Result", routes?.SEARCHRESULT)}
            sx={{ cursor: "pointer" }}
          >
            <ManageSearchIcon style={{color:'#CBCBD7'}}/>
          </Grid>
        </Tooltip>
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
        <Tooltip title="Logout" placement="right">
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
            onClick={() => handleLogoutPopup()}
          >
            <PowerSettingsNewIcon style={{ color: "white" }} />
          </Box>
        </Tooltip>
      </Box>
    </Paper>
  );
};

export default DetachedSidebar;
