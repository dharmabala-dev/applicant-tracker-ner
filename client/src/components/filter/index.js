import React, { useState } from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

export default function Filter({ input, label, menuItems,sendData,type="hardcoded" }) {
  const [selected, setSelected] = useState(input);
  const selectionChangeHandler = (event) => {
    setSelected(event?.target?.value);
    console.log("event?.target?.value", event?.target?.value);
  };

  return (
    <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
      <InputLabel id="demo-select-small-label">{label}</InputLabel>
      <Select
        labelId="demo-select-small-label"
        id="demo-select-small"
        value={selected}
        label="Age"
        onChange={selectionChangeHandler}
      >
        <MenuItem value="" onClick={()=>sendData(type!=="hardcorded" ?[]:"")}>
          <em>None</em>
        </MenuItem>
        {menuItems.map((item) => {
          return (
            <MenuItem value={item?.name} sx={{ fontSize: "14px" }} key={item?.name} onClick={()=>sendData(type!=="hardcoded"?item?.id:item?.name)}>
              {item?.name}
            </MenuItem>
          );
        })}
      </Select>
    </FormControl>
  );
}
