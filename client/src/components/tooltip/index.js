/*
 * Copyright 2022 Agnostiq Inc.
 * Note: This file is subject to a proprietary license agreement entered into between
 * you (or the person or organization that you represent) and Agnostiq Inc. Your rights to
 * access and use this file is subject to the terms and conditions of such agreement.
 * Please ensure you carefully review such agreements and, if you have any questions
 * please reach out to Agnostiq at: [support@agnostiq.com].
 */

import React from "react";
import { Tooltip, Grid } from "@mui/material";
import { Link } from "react-router-dom";

function OverflowTooltip({
  title,
  id,
  length,
  fontSize,
  color,
  width,
  position,
  clickHandle,
  marginBottom,
  fontFamily,
  height,
}) {
  const stringReducer = (string, count) => {
    const maxLength = count || 14;

    let truncatedText = string?.slice(0, maxLength);

    if (truncatedText?.length < string?.length) {
      truncatedText += "...";
    }

    return truncatedText; // Output: "This is a long text..."
  };
  return (
    <Tooltip
      sx={{ color: (theme) => theme.palette.text.primary }}
      interactive="true"
      placement={position || "top"}
      title={title?.length > length ? title : ""}
    >
      <Grid
        sx={{
          height: height || null,
          width: width || null,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          fontSize: fontSize || "14px",
          color: color || ((theme) => theme.palette.text.primary),
          fontFamily: fontFamily || "DM Sans",
          userSelect: color === "transparent" ? "none" : "auto",
          marginBottom: marginBottom || null,
        }}
        onClick={clickHandle}
      >
        {id ? (
          <Link
            style={{ color: "#CBCBD7", textDecoration: "none" }}
            to={`/graph/${id}`}
            state={{}}
          >
            {stringReducer(title, length)}
          </Link>
        ) : (
          stringReducer(title, length)
        )}
      </Grid>
    </Tooltip>
  );
}

export default OverflowTooltip;
