import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import LoginForm from "../components/LoginForm";

const LoginPage = () => {
  return (
    <Grid container sx={{ height: "100vh" }}>
      <Grid size={{ xs: 0, sm: 0, md: 6, lg: 7 }}>
        <img
          src="/login-image.avif"
          alt="login_image"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 5 }} sx={{ background: "#F4F6F8" }}>
        <Stack
          sx={{
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            position: "relative",
          }}
        >
          <Paper
            elevation={2}
            sx={{
              width: {
                xs: 350,
                sm: 375,
                md: 450,
              },
              height: {
                xs: 450,
                sm: 550,
                md: 650,
              },
              backgroundColor: "red",
              borderRadius: 0,
              position: "absolute",
              marginRight: "-15px",
              marginTop: "15px",
              zIndex: 1,
            }}
          ></Paper>
          <Paper
            elevation={2}
            sx={{
              width: {
                xs: 350,
                sm: 375,
                md: 450,
              },
              height: {
                xs: 450,
                sm: 550,
                md: 650,
              },
              borderRadius: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: 2,
              zIndex: 100,
            }}
          >
            <LoginForm />
          </Paper>
        </Stack>
      </Grid>
    </Grid>
  );
};

export default LoginPage;
