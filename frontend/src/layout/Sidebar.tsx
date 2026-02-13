import React, { useMemo } from "react";
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import StoreIcon from "@mui/icons-material/Store";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

interface Props {
  open: boolean;
  toggleTheme: () => void;
  mode: "light" | "dark";
}

export default function Sidebar({ open, toggleTheme, mode }: Props) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [drawerWidth, collapsedWidth] = useMemo(() => {
    return !isMobile ? [240, 72] : [72, 0];
  }, [isMobile]);

  const menuItems = [
    { label: "Sales Overview", icon: <DashboardIcon /> },
    { label: "Stores", icon: <StoreIcon /> },
    { label: "Notifications", icon: <NotificationsIcon /> },
    { label: "Settings", icon: <SettingsIcon /> },
    {
      label: mode === "light" ? "Dark Theme" : "Light Theme",
      icon: mode === "light" ? <DarkModeIcon /> : <LightModeIcon />,
      action: toggleTheme,
    },
  ];

  return (
    <Box
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        transition: "width 0.3s ease",
        backgroundColor: "#000000",
        color:"#ffffff",
        borderRight: `1px solid ${theme.palette.divider}`,
      }}
    >
      <List>
        {menuItems.map((item, index) => (
          <ListItemButton
            key={index}
            onClick={item.action}
            sx={{
              px: 3,
              py: 1.5,
              "&:hover": {
                backgroundColor: theme.palette.action.hover,
              },
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>

            {open && !isMobile && <ListItemText primary={item.label} />}
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}
