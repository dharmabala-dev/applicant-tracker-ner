import { Box, InputBase, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";

function Backenddata() {
  const [backendData, setbackendData] = useState([{}]);
  useEffect(() => {
    fetch("/api")
      .then((response) => response.json())
      .then((data) => setbackendData(data));
  }, []);

  return <Box>Api data: {typeof backendData}</Box>;
}

export default Backenddata;
