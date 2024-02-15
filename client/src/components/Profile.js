import { Box, InputBase, Grid, Button } from "@mui/material";
import React, { useState, useEffect } from "react";
import CustomModal from "./CustomModal";

const button = () => {
  return <Button>View Profile</Button>;
};

function Profile() {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Box
      sx={{
        border: "1px solid red",
        width: "99.9vw",
        height: "99.5vh",
        background: "grey",
      }}
    >
      <Button variant="contained" color="primary" onClick={handleOpen}>
        View Profile
      </Button>

      <CustomModal open={open} handleClose={handleClose} />
    </Box>
  );
}

export default Profile;
