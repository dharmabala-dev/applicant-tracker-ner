// RightModal.js
import React from "react";
import { Modal, Backdrop, Fade } from "@mui/material";
import { Box, Grid, Tab, Button } from "@mui/material";

import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

import EditIcon from "@mui/icons-material/Edit";
import Person2Icon from "@mui/icons-material/Person2";

const CustomModal = ({ open, handleClose, data }) => {
  const [value, setValue] = React.useState("1");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <Modal
      open={open}
      onClose={handleClose}
      sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end" }}
      closeAfterTransition
      // BackdropComponent={Backdrop}
      BackdropProps={{
        timeout: 500,
      }}
    >
      <Fade in={open}>
        <Box
          sx={{
            width: "75%",
            background: "#F9F6EE",
            height: "100%",
            border: "0px solid green",
          }}
        >
          <Grid container>
            <Grid item xs={0.7} />
            <Grid
              item
              xs={7.3}
              sx={{ border: "0px solid yellow", mt: "100px" }}
            >
              <Box
                sx={{
                  background: "white",
                  display: "flex",
                  padding: "15px",
                  borderRadius: "3px",
                  border: "0px solid red",
                }}
              >
                <EditIcon />
                Add Note
              </Box>
              <TabContext value={value}>
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <TabList
                    onChange={handleChange}
                    aria-label="lab API tabs example"
                  >
                    <Tab label="Overview" value="1" />
                    <Tab label="Notes" value="2" />
                  </TabList>
                </Box>
                <TabPanel value="1">
                  <Box>
                    <Box sx={{ fontSize: "40px", mb: "10px" }}>{data.name}</Box>
                    {/* <Box
                      sx={{
                        background: "rgb(226, 223, 210)",
                        padding: "8px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        "&:hover": {
                          background: "rgb(206, 203, 190)", // Change to the desired hover color
                        },
                        display: "inline-block",
                        fontFamily: "'Open Sans', sans-serif",
                      }}
                    >
                      + TAGS
                    </Box> */}

                    <Box sx={{ mt: "10px", fontSize: "20px" }}>
                      Stantec,CH2M HILL,Urban Planning at University og
                      Michigan,City of Malibu,Assisted City
                      Planners,Conservation law Foundation,Skidmore
                      College,Earth Pledge
                    </Box>

                    <Box
                      sx={{
                        background: "white",
                        padding: "15px",
                        mt: "15px",
                        borderRadius: "5px",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <Box sx={{ display: "flex" }}>
                          <Box
                            sx={{
                              background: "green",
                              width: "10px",
                              height: "10px",
                              borderRadius: "10px",
                              margin: "7px 10px 0 0",
                            }}
                          />
                          <Box sx={{ fontWeight: "600", fontSize: "25px" }}>
                            Software Engineer
                          </Box>
                        </Box>
                        <Box>
                          <Person2Icon />
                        </Box>
                      </Box>
                      <Box sx={{ fontSize: "18px" }}>
                        San Francisco,CA,Customer Success,Account
                        Management,Full-Time
                      </Box>
                    </Box>

                    <Grid
                      container
                      sx={{ border: "0px solid red", padding: "5px" }}
                    >
                      <Grid item xs={6} sx={{ padding: "10px" }}>
                        <Box
                          sx={{
                            border: "1px dashed grey",
                            padding: "10px",
                            cursor: "pointer",
                            "&:hover": {
                              background: "rgb(206, 203, 190)",
                            },
                          }}
                        >
                          View Resume
                        </Box>
                      </Grid>
                      <Grid item xs={6} sx={{ padding: "10px" }}>
                        <Box
                          sx={{
                            border: "1px dashed grey",
                            padding: "10px",
                            cursor: "pointer",
                            "&:hover": {
                              background: "rgb(206, 203, 190)", // Change to the desired hover color
                            },
                          }}
                        >
                          Download Resume
                        </Box>
                      </Grid>
                      <Grid item xs={12} sx={{ padding: "10px" }}>
                        <Box sx={{ height: "1px", background: "grey" }} />

                        <Box
                          sx={{
                            padding: "10px",
                            background: "white",
                            mt: "20px",
                            cursor: "text",
                          }}
                        >
                          + Add Tag
                        </Box>

                        <Box
                          sx={{
                            padding: "10px",
                            background: "white",
                            mt: "18px",
                            cursor: "pointer",
                            fontSize: "20px",
                            borderRadius: "3px",
                            display: "grid",
                            placeItems: "center",
                            "&:hover": {
                              background: "rgb(206, 203, 190)", // Change to the desired hover color
                            },
                          }}
                        >
                          Next Profile
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                </TabPanel>
                <TabPanel value="2">Notes</TabPanel>
              </TabContext>
            </Grid>
            <Grid item xs={4} sx={{ border: "0px solid blue" }}>
              r
            </Grid>
          </Grid>
        </Box>
      </Fade>
    </Modal>
  );
};

export default CustomModal;
