import { Box, InputBase, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";
// import { pdfjs, Document, Page } from 'react-pdf'
import { useParams } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useNavigate } from "react-router-dom";
import CustomModal from "../../components/CustomModal";
import { RecentlyViewed } from "../../components/Cards";
import UserCard from "../../components/UserCard";
import Icon from "../../components/iconButton";
import AppLogo from "../../assets/icons/brandLogo.svg";
import Filter from "../../components/filter";
import {
  searchProfile,
  viewRecentSearches,
  genericRoles,
  skillList,
  extractEntities,
} from "../../services/apis";

function SearchResult() {
  const navigate = useNavigate();
  const { query } = useParams();
  const [searchedResults, setSearchedResult] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [rolesDropdown, setRolesDropdown] = useState([]);
  const [skillsDropdown, setSkillsDropdown] = useState([]);
  const [value, setValue] = useState(query);
  const [arr, setArr] = useState([]);
  // const [tagsFromInput, setTagsFromInput] = useState([]);
  // const [filteredResumes, setFilteredResumes] = useState([]);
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

  const autofill = [
    "react",
    "react js",
    "3 years",
    "experience",
    "rejected",
    "yrs",
    "accepted",
  ];

  // const searchResumes = () => {
  //   const query = value.toLowerCase();

  //   const filteredResumes = resumes.filter((resume) => {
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

  // const tags = (arr) => {
  //   if (arr?.includes("yrs") || arr?.includes("yr")) {
  //     setTagsFromInput(["Years"]);
  //   } else {
  //     setTagsFromInput(tagsFromInput.filter((item) => item !== "Years"));
  //   }
  // };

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

  // const openSuggestions = () => {
  //   setOpenAutoFill(!openAutoFill);
  // };

  // const clickSuggestion = (value) => {
  //   setValue(value);
  // };

  const search = () => {
    console.log("searchProfile api triggered");
    const bodyParameters = {
      profile: {
        id: "",
        ProfileName: "",
        Experience: "3",
        Address: "",
        City: "",
        FileName: "",
        skills: [],
        roles: [
          {
            role_id: 2,
          },
          {
            role_id: 1,
            role_name: "Project Manager",
          },
        ],
        OtherRoles: [],
        OtherSkills: ["Mulesoft"],
        PhoneNumber: "",
        Email: "",
      },
    };
    // bodyParameters
    searchProfile(bodyParameters)
      .then((payload) => {
        console.log("payload for search", payload);
        console.log("bodyParameters", bodyParameters);
        setSearchedResult(payload);
      })
      .catch((error) => {
        console.log("searchProfile", error);
        setSearchedResult([]);
      });
  };

  useEffect(() => {
    extractEntities({ query: value })
      .then((payload) => {
        setSearchedResult(payload);
      })
      .catch((error) => {
        console.log("extractEntities", error);
        setSearchedResult([]);
      });

    viewRecentSearches(1)
      .then((payload) => {
        setRecentSearches(payload);
      })
      .catch((error) => {
        setRecentSearches([]);
      });

    genericRoles()
      .then((payload) => {
        setRolesDropdown(payload);
      })
      .catch((error) => {
        setRolesDropdown([]);
      });

    skillList()
      .then((payload) => {
        setSkillsDropdown(payload);
      })
      .catch((error) => {
        setSkillsDropdown([]);
      });
  }, []);

  const history = [
    {
      id: 47,
      ProfileName: "Sheikh Amman|Postman|Sherwin-Williams",
    },
    {
      id: 38,
      ProfileName: "Fusce dui nunc|JONATHAN PATTERSON",
    },
  ];

  useEffect(() => {
    console.log("searchedResults", searchedResults);
  }, [searchedResults]);

  const cityFilterList = [
    {
      id: 1,
      name: "Hyderabad",
    },
    {
      id: 2,
      name: "Chennai",
    },
    {
      id: 3,
      name: "Mumbai",
    },
    {
      id: 4,
      name: "Banglore",
    },
    {
      id: 5,
      name: "Delhi",
    },
    {
      id: 6,
      name: "Pune",
    },
  ];

  const experienceFilterList = [
    {
      id: 1,
      name: "0",
    },
    {
      id: 2,
      name: "1",
    },
    {
      id: 3,
      name: "2",
    },
    {
      id: 4,
      name: "3",
    },
    {
      id: 5,
      name: "4",
    },
    {
      id: 6,
      name: "5",
    },
    {
      id: 7,
      name: "6",
    },
    {
      id: 8,
      name: "7",
    },
    {
      id: 9,
      name: "8",
    },
    {
      id: 10,
      name: "9",
    },
    {
      id: 11,
      name: "10",
    },
  ];

  return (
    <Box sx={{ height: "calc(99vh - 150px)" }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box
          sx={{ width: "30%" }}

          // onClick={() => {
          //   setOpenAutoFill(!openAutoFill);
          // }}
        >
          <InputBase
            placeholder="Search"
            sx={{
              "&:hover": {
                backgroundColor: "#D0CDC8",
              },
              color: "#CBCBD7",
              border: "1px solid rgb(183, 179, 171)",
              borderRadius: "20px",
              // borderTopLeftRadius: "20px",
              // borderTopRightRadius: "20px",
              // borderBottomLeftRadius: openAutoFill ? "0px" : "20px",
              // borderBottomRightRadius: openAutoFill ? "0px" : "20px",
              width: "100%",
              height: "40px",
              "&::placeholder": {
                textAlign: "center",
              },
            }}
            value={value}
            // onClick={openSuggestions}
            onChange={onChange}
            startAdornment={
              <Box
                onClick={() => search()}
                sx={{ cursor: "pointer", margin: "5px 5px 0px 10px" }}
              >
                <SearchIcon />
              </Box>
            }
            endAdornment={
              <Grid sx={{ paddingRight: "5px" }}>
                {value && (
                  <Box
                    onClick={clearSearch}
                    sx={{
                      cursor: "pointer",
                      margin: "5px 5px 0 0",
                    }}
                  >
                    <CloseIcon />
                  </Box>
                )}
              </Grid>
            }
          />

          {openAutoFill === true && (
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
                    // clickSuggestion(suggestion);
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
          )}
        </Box>
        {/* // rolesDropdown */}
        <Filter input="" label="Role" menuItems={rolesDropdown} />

        {/* // skillsDropdown */}
        <Filter input="" label="Skill" menuItems={skillsDropdown} />

        <Filter input="" label="City" menuItems={cityFilterList} />

        <Filter input="" label="Exp(yrs)" menuItems={experienceFilterList} />
      </Box>
      <Box sx={{ fontSize: "18px", m: "30px 0 50px 0" }}>Recent Searches</Box>
      <Grid sx={{ display: "flex" }}>
        {/* recentSearches*/}
        {history.map((profile) => (
          <Grid item xs={1.5}>
            <RecentlyViewed name={profile?.ProfileName} />
          </Grid>
        ))}
      </Grid>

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
      </Grid>
      {searchedResults.length === 0 ? (
        <Box sx={{ color: "black", fontSize: "24px" }}>No Results Found</Box>
      ) : (
        searchedResults.map((profile) => (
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
              viewHandler={() => navigate(`/Profiledetails/${profile?.id}`)}
              downloadHandler={() => console.log("downloadHandler")}
            />
          </Box>
        ))
      )}
    </Box>
  );
}

export default SearchResult;
