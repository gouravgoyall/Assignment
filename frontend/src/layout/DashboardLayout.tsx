import React, { useState } from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Dashboard from "../pages/Dashboard";

interface Props {
  toggleTheme: () => void;
  mode: "light" | "dark";
}

export default function DashboardLayout({ toggleTheme, mode }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header open={open} setOpen={setOpen} mode={mode} />
 
      <Box sx={{ display: "flex", flexGrow: 1 }}>
        <Sidebar open={open} toggleTheme={toggleTheme} mode={mode} />

        <Box
          sx={{
            flexGrow: 1,
            backgroundColor: "background.default",
            color: "text.primary",
            p: 3,
          }}
        >
          <Dashboard mode={mode} />
        </Box>
      </Box>
    </Box>
  );
}
