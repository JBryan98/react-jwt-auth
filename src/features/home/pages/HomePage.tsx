import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useAuthStore } from "../../auth/store/useAuthStore";

const HomePage = () => {
  const { profile } = useAuthStore((state) => state);

  return (
    <Paper elevation={0} sx={{ p: 2 }}>
      <Typography variant="h3" gutterBottom>
        Bienvenido, {profile?.firstName} {profile?.lastName}
      </Typography>
      <pre>{JSON.stringify(profile, null, 2)}</pre>
    </Paper>
  );
};

export default HomePage;
