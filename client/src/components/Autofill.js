import { Box, InputBase, Grid } from "@mui/material";
import React, { useState, useEffect } from "react";

function Autofill({ width }) {
  const autofill = ["react", "react js", "3 years", "experience", "rejected"];
  return (
    <>
      <Box
        sx={{
          borderTopLeftRadius: "25px",
          borderTopRightRadius: "25px",
          border: "1px solid rgb(183, 179, 171)",
          padding: "10px",
          width: width,
          height: "20px",
        }}
      >
        autofill
      </Box>
      <Box
        sx={{
          height: "200px",
          width: width,
          border: "1px solid rgb(183, 179, 171)",
          borderBottomLeftRadius: "25px",
          borderBottomRightRadius: "25px",
          padding: "10px",
        }}
      >
        {autofill.map((suggestion, index) => (
          <Box key={index} sx={{ border: "0px solid red" }}>
            {suggestion}
          </Box>
        ))}
      </Box>
    </>
  );
}

export default Autofill;
