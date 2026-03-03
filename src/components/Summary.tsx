import React from "react";
import { Typography, Box } from "@mui/material";

interface SummaryProps {
  total: number;
}

const Summary: React.FC<SummaryProps> = ({ total }) => {
  console.log("Rendering: Summary");

  return (
    <Box mt={3}>
      <Typography variant="h6" fontWeight={600}>
        Total Cost: ₹ {total.toFixed(2)}
      </Typography>
    </Box>
  );
};

export default React.memo(Summary);