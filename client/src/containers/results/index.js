import React from "react";
import PropTypes from "prop-types";
import UserCard from "../../components/UserCard";
import { Box, Grid } from "@mui/material";

function Result(props) {
  const results = [
    {
      name: "Manish",
      location: "Chennai",
      certifications: "React",
      skills: "Node js",
    },
    {
      name: "Manish",
      location: "Chennai",
      certifications: "React",
      skills: "Node js",
    },
    {
      name: "Manish",
      location: "Chennai",
      certifications: "React",
      skills: "Node js",
    },
  ];
  return (
    <Box>
      {results.map((item) => (
        <Grid item xs={6} sx={{ padding: "15px" }}>
          <UserCard
            name={item.name}
            location={item.location}
            certifications={item.certifications}
            skills={item.skills}
          />
        </Grid>
      ))}
    </Box>
  );
}

Result.propTypes = {};

export default Result;
