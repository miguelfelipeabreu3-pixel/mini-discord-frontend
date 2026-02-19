import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider, createTheme } from "@mui/material/styles";

// Tema dark global
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#121212', // fundo geral da página
      paper: '#1e1e1e',   // fundo de componentes como Picker e Cards
    },
    primary: {
      main: '#90caf9', // cor primária para botões e destaques
    },
    text: {
      primary: '#ffffff', // texto padrão
      secondary: '#b0b0b0', // textos secundários
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          backgroundColor: '#1e1e1e', // fundo dos inputs
          borderRadius: 4,
        },
      },
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={darkTheme}>
      <CssBaseline /> {/* aplica reset e dark mode global */}
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
