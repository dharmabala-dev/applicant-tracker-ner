import { Box, InputBase, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";

import useDrivePicker from "react-google-drive-picker";
function Search() {
  const [openPicker, data, authResponse] = useDrivePicker();

  const handleOpenClicker = () => {
    openPicker({
      clientId:
        "868233131159-cf2sklhoq7osohe8jv2dc4dfbatmdgni.apps.googleusercontent.com",
      developerKey: "AIzaSyDU6jYNvovLKSnqj4lFHA0nUspIJKQ8fpg",
      viewId: "DOCS",
      showUploadView: true,
      showUploadFolders: true,
      supportDrives: true,
      multiselect: true,
    });
  };

  useEffect(() => {
    if (data) {
      // data.docs.map((i) => console.log(i));
      console.log(data);
    }
  }, [data]);
  return (
    <Box sx={{ cursor: "pointer" }} onClick={() => handleOpenClicker()}>
      Google drive
    </Box>
  );
}

export default Search;
