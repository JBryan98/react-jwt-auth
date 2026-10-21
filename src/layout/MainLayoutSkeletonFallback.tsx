import { Typography } from "@mui/material";

// Fallback que se utiliza con react router dom, para mostrar un mensaje mientras se hidrata el layout principal
const MainLayoutSkeletonFallback = () => {
  return (
    <Typography variant="body1" sx={{ padding: 2 }}>
      Cargando información....
    </Typography>
  );
};

export default MainLayoutSkeletonFallback;
