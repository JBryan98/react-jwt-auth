import { createTheme } from "@mui/material/styles";
import { esES } from "@mui/material/locale";

const theme = createTheme(
  {
    typography: {
      fontFamily: "'Roboto', sans-serif",
      h1: {
        fontWeight: 700,
        fontSize: "2.125rem",
        lineHeight: 1.167,
      },
      h2: {
        fontWeight: 700,
        fontSize: "1.5rem",
        lineHeight: 1.2,
      },
      h3: {
        fontWeight: 600,
        fontSize: "1.25rem",
        lineHeight: 1.167,
      },
      h4: {
        fontWeight: 600,
        fontSize: "1rem",
        lineHeight: 1.235,
      },
      h5: {
        fontWeight: 500,
        fontSize: "0.875rem",
        lineHeight: 1.334,
      },
      h6: {
        fontWeight: 500,
        fontSize: "0.75rem",
        lineHeight: 1.6,
      },
      subtitle1: {
        fontWeight: 500,
        fontSize: "0.875rem",
        lineHeight: 1.75,
      },
      subtitle2: {
        fontWeight: 400,
        fontSize: "0.75rem",
        lineHeight: 1.57,
      },
      body1: {
        fontWeight: 400,
        fontSize: "0.875rem",
        lineHeight: 1.334,
      },
      body2: {
        fontWeight: 400,
        fontSize: "0.875rem",
        lineHeight: 1.5,
      },
      caption: {
        fontWeight: 400,
        fontSize: "0.75rem",
        lineHeight: 1.66,
      },
      button: {
        fontWeight: 500,
        fontSize: "0.875rem",
        lineHeight: 1.75,
      },
      overline: {
        fontWeight: 400,
        fontSize: "0.75rem",
        lineHeight: 2.66,
      },
    },
    shape: {
      borderRadius: 3,
    },
    cssVariables: true,
  },
  esES,
);

export default theme;
