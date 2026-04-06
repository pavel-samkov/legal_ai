import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0f5a46",
      light: "#4d8c78",
      dark: "#08392d"
    },
    secondary: {
      main: "#c08a2e"
    },
    background: {
      default: "#f3efe6",
      paper: "#fffdf8"
    },
    text: {
      primary: "#14231d",
      secondary: "#4f6257"
    }
  },
  shape: {
    borderRadius: 18
  },
  typography: {
    fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontSize: "3.4rem",
      fontWeight: 700,
      lineHeight: 1.05
    },
    h2: {
      fontWeight: 700
    },
    h3: {
      fontWeight: 700
    },
    button: {
      textTransform: "none",
      fontWeight: 600
    }
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none"
        }
      }
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(15, 90, 70, 0.08)",
          boxShadow: "0 20px 60px rgba(20, 35, 29, 0.06)"
        }
      }
    }
  }
});
