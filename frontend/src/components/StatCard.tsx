import React, { ReactNode } from "react";

import { Card, Typography, Box } from "@mui/material";

interface Props {
  title: string;
  value: string;
  icon: ReactNode;
  iconBgColor: string;
  iconColor: string;
}

export default function StatCard({
  title,
  value,
  icon,
  iconBgColor,
  iconColor,
}: Props) {
  return (
    <Card
      sx={{
        width: "100%",
        height: 120,
        display: "flex",
        alignItems: "center",
        px: 3,
        boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      }}
    >
      {/* Icon Circle */}
      <Box
        sx={{
          width: 60,
          height: 60,
          borderRadius: "50%",
          backgroundColor: iconBgColor,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mr: 3,
        }}
      >
        <Box sx={{ color: iconColor, fontSize: 32, display: "flex" }}>
          {icon}
        </Box>
      </Box>

      {/* Text Section */}
      <Box>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 0.5 }}>
          {title}
        </Typography>

        <Typography variant="h5" fontWeight={700}>
          {value}
        </Typography>
      </Box>
    </Card>
  );
}
