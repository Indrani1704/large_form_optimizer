import React from "react";
import TextField from "@mui/material/TextField";
import type { FormInputProps } from "../types/interface/form.types";

const FormInput: React.FC<FormInputProps> = ({
  label,
  name,
  type = "text",
  value,
  onChange,
}) => {
  console.log(`Rendering: ${name}`);

  return (
    <TextField
      fullWidth
      variant="outlined"
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      size="medium"
    />
  );
};

export default React.memo(FormInput);