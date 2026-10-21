import { RouterProvider } from "react-router-dom";
import { router } from "./appRoutes";

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
