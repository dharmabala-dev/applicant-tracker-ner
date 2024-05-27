import { Box, InputBase, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";
// import { pdfjs, Document, Page } from 'react-pdf'
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useNavigate } from "react-router-dom";
import CustomModal from "../components/CustomModal";
import { RecentlyViewed } from "../components/Cards";
import UserCard from "../components/UserCard";
import Icon from "../components/iconButton";
import AppLogo from "../assets/icons/brandLogo.svg";

function Home() {
  const [value, setValue] = useState("");
  const [results, setResults] = useState([]);
  const [arr, setArr] = useState([]);
  const [tagsFromInput, setTagsFromInput] = useState([]);
  const [filteredResumes, setFilteredResumes] = useState([]);
  const [openAutoFill, setOpenAutoFill] = useState(false);
  const [clickedSearch, setClickedSearch] = useState(false);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  const handleOpen = (name) => {
    setOpen(true);
    setName(name);
  };

  const handleClose = () => {
    setOpen(false);
  };



  useEffect(() => {
    console.log("value", value);
  }, [value]);

  // const searchResumes = () => {
  //   const query = value.toLowerCase();

  //   const filteredResumes = resumes.filter((resume) => {
  //     // Check if the name, experience, or skills include the search query
  //     return (
  //       resume.name.some((name) => name.toLowerCase().includes(query)) ||
  //       resume.experience.some((exp) => exp.toLowerCase().includes(query)) ||
  //       resume.skills.some((skill) => skill.toLowerCase().includes(query)) ||
  //       resume.status.some((status) => status.toLowerCase().includes(query)) ||
  //       resume.experience.some((experience) =>
  //         experience.toLowerCase().includes(query)
  //       )
  //     );
  //   });

  //   setFilteredResumes(filteredResumes);
  // };

  const tags = (arr) => {
    if (arr?.includes("yrs") || arr?.includes("yr")) {
      setTagsFromInput(["Years"]);
    } else {
      setTagsFromInput(tagsFromInput.filter((item) => item !== "Years"));
    }
  };

  const onChange = (event) => {
    setValue(event.target.value);
  };
  // useEffect(() => {
  //   tags(arr);
  //   searchResumes();
  // }, [value]);

  const clearSearch = () => {
    setValue("");
  };

  // useEffect(() => {
  //   setArr(value.split(" ").filter((word) => word.length > 0));
  // }, [value]);

  const openSuggestions = () => {
    setOpenAutoFill(!openAutoFill);
  };

  // const clickSuggestion = (value) => {
  //   setValue(value);
  // };

  const recentlyViewed = [
    "Xavi Hernández",
    "Thomas Tuchel",
    "Jurgen Klopp",
    "Pep Guardiola",
  ];

  const navigate = useNavigate();

  const search=()=>{
    console.log("Search");

      navigate(`/Result/${value}`)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      search();
    }
  };

  return (
    <Box sx={{ height: "calc(99vh - 150px)" }}>
      {!clickedSearch && (
        <>
          <Box sx={{ fontSize: "18px", m: "0 0 50px 0" }}>Recent Searches</Box>
          <Grid sx={{ display: "flex" }}>
            {recentlyViewed.map((profile) => (
              <Grid item xs={1.5}>
                <RecentlyViewed name={profile} />
              </Grid>
            ))}
          </Grid>
        </>
      )}

      <Grid container sx={{ mt: "15px" }}>
        <Grid item xs={clickedSearch ? 1.5 : 0}>
          {clickedSearch && (
            <>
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
            </>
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
              <>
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
              </>
            )}

            <Box
              sx={{ width: "30%" }}
              onClick={() => {
                setOpenAutoFill(!openAutoFill);
              }}
            >
              <InputBase
                placeholder="Search"
                onKeyDown={handleKeyDown}
                sx={{
                  // "&:hover": {
                  //   backgroundColor: "#D0CDC8",
                  // },
                  color: "black",
                  border: "1px solid #A1A9A9",
                  borderRadius: "20px",
                  width: "100%",
                  height: "40px",
                  "&::placeholder": {
                    textAlign: "center",
                  },
                }}
                value={value || ""}
                // onClick={openSuggestions}
                onChange={onChange}
                startAdornment={
                  <Box
                    sx={{ cursor: "pointer", margin: "5px 5px 0px 10px" }}
                  // onClick={() => search()}
                  >
                    <SearchIcon sx={{ color: '#CBCBD7' }} />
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

              {/* {openAutoFill === true && (
                <Box
                  sx={{
                    // height: "200px",
                    width: "100%",
                    border: "1px solid rgb(183, 179, 171)",
                    borderBottomLeftRadius: "20px",
                    borderBottomRightRadius: "20px",
                    // padding: "10px",
                  }}
                >
                  {autofill.map((suggestion, index) => (
                    <Box
                      key={index}
                      sx={{
                        padding: "10px 0 5px 10px",
                        "&:hover": {
                          backgroundColor: "#D0CDC8",
                        },
                        display: "flex",
                        alignItems: "center",
                        borderRadius: "8px",
                        cursor: "mouse",
                      }}
                      onClick={() => {
                        clickSuggestion(suggestion);
                        setClickedSearch(true);
                      }}
                    >
                      <Box
                        sx={{
                          cursor: "mouse",
                          display: "grid",
                          placeItems: "center",
                        }}
                      >
                        <AccessTimeIcon fontSize="small" />
                      </Box>

                      <Box sx={{ marginLeft: "10px", cursor: "default" }}>
                        {suggestion}
                      </Box>
                    </Box>
                  ))}
                </Box>
              )} */}
            </Box>

            {/* {clickedSearch && (
              <Box sx={{ mt: "20px", height: "1px", background: "grey" }} />
            )} */}

            {/* {value &&
              (filteredResumes.length === 0 ? (
                <Box
                  sx={{ m: "30px 0 0 0", fontSize: "24px" }}
                >
                  Results not found
                </Box>
              ) : (
                filteredResumes.map((resume) => (
                  <Box
                    onClick={() => handleOpen(resume.name)}
                    sx={{ padding: "15px" }}
                  >
                    <UserCard
                      width="50%"
                      name={resume.name}
                      location={resume.city}
                      certifications={resume.certifications}
                      skills={resume.skills}
                    />
                  </Box>
                ))
              ))} */}

            {results.map((profile) => (
              <Box
                onClick={() => handleOpen(profile.name)}
                sx={{
                  display: "grid",
                  placeItems: "center",
                  padding: "15px 0",
                }}
              >
                <UserCard
                  width="50%"
                  name={profile?.ProfileName}
                  location={profile?.City}
                  roles={profile?.roles}
                  skills={profile?.skills}
                  experience={profile?.Experience}
                  email={profile?.Email}
                  phone={profile?.PhoneNumber}
                />
              </Box>
            ))}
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
