import { Box, InputBase, Grid } from "@mui/material";
import React, { useState, useEffect,useMemo } from "react";
// import { pdfjs, Document, Page } from 'react-pdf'
import { useParams, useLocation } from "react-router-dom";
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
  postRecentSearches,
} from "../../services/apis";

function SearchResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const { value } = location.state || "";
  const [searchedResults, setSearchedResult] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [rolesDropdown, setRolesDropdown] = useState([]);
  const [skillsDropdown, setSkillsDropdown] = useState([]);
  const [Value, setValue] = useState(value);
  const [arr, setArr] = useState([]);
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

  const recentProfilesWithColors = useMemo(() => {
    return recentSearches.map((profile) => ({
      profile: profile,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }, [recentSearches]);

  const autofill = [
    "react",
    "react js",
    "3 years",
    "experience",
    "rejected",
    "yrs",
    "accepted",
  ];


  const onChange = (event) => {
    setValue(event.target.value);
  };

  const clearSearch = () => {
    setValue("");
  };



  // {
  //   profile: {
  //     id: "",
  //     ProfileName: "",
  //     Experience: "3",
  //     Address: "",
  //     City: "",
  //     FileName: "",
  //     skills: [],
  //     roles: [
  //       {
  //         role_id: 2,
  //       },
  //       {
  //         role_id: 1,
  //         role_name: "Project Manager",
  //       },
  //     ],
  //     OtherRoles: [],
  //     OtherSkills: ["Mulesoft"],
  //     PhoneNumber: "",
  //     Email: "",
  //   },
  // }

  const [bodyParameters, setBodyParameters] = useState({
    profile: {
      id: "",
      ProfileName: "",
      Experience: "",
      Address: "",
      City: "",
      FileName: "",
      skills: [],
      roles: [],
      OtherRoles: [],
      OtherSkills: [],
      PhoneNumber: "",
      Email: "",
    },
  });




  const filterRole = (roleId) => {
    console.log("filterRole");
    setBodyParameters((prevState) => ({
      ...prevState,
      profile: {
        ...prevState.profile,
        roles: [
          {
              "role_id": roleId
          }
          
      ]
      },
    }));
  };
  const filterSkill = (skill) => {
    setBodyParameters((prevState) => ({
      ...prevState,
      profile: {
        ...prevState.profile,
        OtherSkills: [skill],
        skills:[skill]
      },
    }));
  };
  const filterCity = (city) => {
    setBodyParameters((prevState) => ({
      ...prevState,
      profile: {
        ...prevState.profile,
        City: city,
      },
    }));
  };
  const filterExperience = (exp) => {
    setBodyParameters((prevState) => ({
      ...prevState,
      profile: {
        ...prevState.profile,
        Experience: exp,
      },
    }));
  };

  

  useEffect(() => {
    searchProfile(bodyParameters)
      .then((payload) => {
        setSearchedResult(payload);
      })
      .catch((error) => {
        console.log("searchProfile", error);
        setSearchedResult([]);
      });
  }, [bodyParameters]);

  useEffect(() => {
    if (Value) {
      console.log('have value');
      extractEntities({ query: Value })
        .then((payload) => {
          setSearchedResult(payload);
        })
        .catch((error) => {
          console.log("extractEntities", error);
          setSearchedResult([]);
        });
    }

    viewRecentSearches()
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

  const postSearch = (profileId) => {
    postRecentSearches(profileId)
      .then((payload) => {})
      .catch((error) => {
        console.log(error);
      });
  };


  const handleDownload = (profile) => {
    const splitProfile = profile.FileName.split('.');
    const blobName = splitProfile[0] + "_" + profile.id + ".pdf";

    if (blobName) {
        window.open(`http://localhost:3000/api/file/fetch?blobname=${blobName}`) // for viewing

        fetch(`http://localhost:3000/api/file/fetch?blobname=${blobName}`)
            .then(response => response.arrayBuffer())
            .then(buffer => {
                const blob = new Blob([buffer], { type: 'application/pdf' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = blobName.slice(0, blobName.lastIndexOf("_")) + blobName.slice(blobName.lastIndexOf("."));
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            })
            .catch(error => console.error('API Error:', error));
    }
}

const handleKeyDown = (event) => {
  if (event.key === "Enter") {
    setBodyParameters((prevState) => ({
      ...prevState,
      profile: {
        ...prevState.profile,
        ProfileName: Value,
      },
    }));

  }
};

  return (
    <Box sx={{ height: "calc(99vh - 150px)" }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box
          sx={{ width: "30%" }}


        >
          <InputBase
            placeholder="Search"
            onKeyDown={handleKeyDown}
            sx={{
              // "&:hover": {
              //   backgroundColor: "#D0CDC8",
              // },
              color: "#A1A9A9",
              border: "1px solid #A1A9A9",
              borderRadius: "20px",
              width: "100%",
              height: "40px",
              "&::placeholder": {
                textAlign: "center",
              },
            }}
            value={Value}
            // onClick={openSuggestions}
            onChange={onChange}
            startAdornment={
              <Box
                // onClick={() => search()}
                sx={{ cursor: "pointer", margin: "5px 5px 0px 10px" }}
              >
                <SearchIcon />
              </Box>
            }
            endAdornment={
              <Grid sx={{ paddingRight: "5px" }}>
                {Value && (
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

                width: "100%",
                border: "1px solid rgb(183, 179, 171)",
                borderBottomLeftRadius: "20px",
                borderBottomRightRadius: "20px",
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

        <Filter
        type="roles"
          input=""
          label="Role"
          menuItems={rolesDropdown}
          sendData={filterRole}
        />

        {/* <Filter
          type="skills"
          input=""
          label="Skill"
          menuItems={skillsDropdown}
          sendData={filterSkill}
        /> */}

        <Filter
          input=""
          label="City"
          menuItems={cityFilterList}
          sendData={filterCity}
        />

        <Filter
          input=""
          label="Exp(yrs)"
          menuItems={experienceFilterList}
          sendData={filterExperience}
        />
      </Box>
      <Box sx={{ fontSize: "18px", m: "30px 0 50px 0" }}>Recent Searches</Box>
      <Grid sx={{ display: "flex" }}>
        {/* recentSearches*/}
        {recentProfilesWithColors?.slice(0, 5)?.map((profile) => (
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
            key={profile?.id}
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
              viewHandler={() => {
                navigate(`/Profiledetails/${profile?.id}`);
                postSearch(profile?.id);
              }}
              downloadHandler={() => handleDownload(profile)}
            />
          </Box>
        ))
      )}
    </Box>
  );
}

export default SearchResult;
