import React, { useState, useMemo, useEffect } from "react";
import { Box, InputBase, Grid } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";
import CustomModal from "../components/CustomModal";
import RecentlyViewed from "../components/cards/recentlyViewed";
import UserCard from "../components/UserCard";
import Icon from "../components/iconButton";
import AppLogo from "../assets/icons/brandLogo.svg";
import { viewRecentSearches, postRecentSearches } from "../services/apis";

const colors = [
  "#ff9b9b",
  "#6BC7C5",
  "#F7Bf81",
  "#e3ffd7",
  "#ddc2ff",
  "#cdd3ff",
  "#ffdcf1",
  "#eed7a1",
  "#f7efd2",
  "#b9e2f5",
];

const recentlyViewedProfiles = [
  "Xavi Hernández",
  "Thomas Tuchel",
  "Jurgen Klopp",
  "Pep Guardiola",
];

function Home() {
  const [value, setValue] = useState("");
  const [results, setResults] = useState([]);
  const [openAutoFill, setOpenAutoFill] = useState(false);
  const [clickedSearch, setClickedSearch] = useState(false);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);

  const navigate = useNavigate();

  const handleOpen = (name) => {
    setOpen(true);
    setName(name);
  };
  useEffect(() => {
    viewRecentSearches()
      .then((payload) => {
        setRecentSearches(payload);
      })
      .catch((error) => {
        setRecentSearches([]);
      });
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  const onChange = (event) => {
    setValue(event.target.value);
  };

  const clearSearch = () => {
    setValue("");
  };

  const search = () => {
    console.log("Search");
    navigate(`/Result`, { state: { value } });
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      search();
    }
  };

  const postSearch = (profileId) => {
    postRecentSearches(profileId)
      .then((payload) => {})
      .catch((error) => {
        console.log(error);
      });
  };

  //recentSearches
  const recentProfilesWithColors = useMemo(() => {
    return recentSearches.map((profile) => ({
      profile: profile,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }, [recentSearches]);

  return (
    <Box sx={{ height: "calc(99vh - 150px)" }}>
      <Box sx={{ fontSize: "18px", m: "10px 0 50px 0" }}>Recent Searches</Box>
      <Grid sx={{ display: "flex" }}>
        {recentProfilesWithColors?.slice(0,5)?.map((profile) => (
          <Grid item xs={1.5} key={profile?.id}>
            <RecentlyViewed
              name={profile?.profile?.ProfileName}
              color={profile?.color}
              clickHandler={() => {
                navigate(`/Profiledetails/${profile?.profile?.id}`);
                postSearch(profile?.profile?.id);
              }}
            />
          </Grid>
        ))}
      </Grid>

      <Grid container sx={{ mt: "15px" }}>
        <Grid item xs={clickedSearch ? 1.5 : 0}>
          {clickedSearch && (
            <Box
              sx={{
                fontSize: "30px",
                display: "flex",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <Icon
                padding="1px 0px 0px 0px"
                className="iconProp"
                src={AppLogo}
                status="active"
                alt="App Logo"
                type="pointer"
              />
            </Box>
          )}
        </Grid>
        <Grid item xs={clickedSearch ? 10.5 : 12}>
          <Box
            id="searchbar"
            sx={{
              display: "flex",
              flexDirection: "column",
              mt: clickedSearch ? "0px" : "30px",
              justifyContent: !clickedSearch && "center",
              alignItems: !clickedSearch && "center",
            }}
          >
            {!clickedSearch && (
              <Box
                sx={{
                  fontSize: "70px",
                  fontWeight: "600",
                  marginBottom: "10px",
                  cursor: "default",
                }}
              >
                <Icon
                  padding="1px 0px 0px 0px"
                  className="iconProp"
                  src={AppLogo}
                  status="active"
                  alt="App Logo"
                  type="pointer"
                />
              </Box>
            )}
            <Box
              sx={{ width: "30%" }}
              onClick={() => setOpenAutoFill(!openAutoFill)}
            >
              <InputBase
                placeholder="Search"
                onKeyDown={handleKeyDown}
                sx={{
                  color: "#A1A9A9",
                  border: "1px solid #A1A9A9",
                  borderRadius: "20px",
                  width: "100%",
                  height: "40px",
                  "&::placeholder": { textAlign: "center" },
                }}
                value={value}
                onChange={onChange}
                startAdornment={
                  <Box sx={{ cursor: "pointer", margin: "5px 5px 0px 10px" }}>
                    <SearchIcon sx={{ color: "#CBCBD7" }} />
                  </Box>
                }
                endAdornment={
                  <Grid sx={{ paddingRight: "5px" }}>
                    {value && (
                      <Box
                        onClick={clearSearch}
                        sx={{ cursor: "pointer", margin: "5px 5px 0 0" }}
                      >
                        <CloseIcon />
                      </Box>
                    )}
                  </Grid>
                }
              />
            </Box>
          </Box>
        </Grid>
        <CustomModal
          open={open}
          handleClose={handleClose}
          data={{ name: name }}
        />
      </Grid>
    </Box>
  );
}

export default Home;
