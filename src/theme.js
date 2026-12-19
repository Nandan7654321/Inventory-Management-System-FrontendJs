import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#475569", dark: "#334155", light: "#94A3B8" },
    secondary: { main: "#0F172A" },
    background: { default: "#F8FAFC" },
  },
  shape: { borderRadius: 8 },
  typography: {
    h4: { fontWeight: 700 },
    button: { textTransform: "none" },
  },
});

export default theme;
