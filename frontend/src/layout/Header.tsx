import React from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

interface Props {
  open: boolean;
  setOpen: (value: boolean) => void;
  mode: String
}

export default function Header({ open, setOpen,mode }: Props) {
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: mode === "light" ? "#0C6470" : "#161A33",
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          onClick={() => setOpen(!open)}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Sales Dashboard
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography>Hello User</Typography>
          <Avatar sx={{ width: 32, height: 32 }} />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
