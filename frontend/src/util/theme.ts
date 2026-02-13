import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#1f6f78", 
    },

    background: {
      default: "#f4f6f8", 
      paper: "#ffffff",
    },

    text: {
      primary: "#1e1e1e",
      secondary: "#6b7280",
    },
  },
  shape: {
    borderRadius: 8,
  },

  typography: {
    fontFamily: "Inter, Roboto, sans-serif",
    h6: {
      fontWeight: 600,
    },
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        },
      },
    },
  },
});

export default theme;
