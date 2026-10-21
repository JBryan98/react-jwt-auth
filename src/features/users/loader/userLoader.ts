import { type LoaderFunctionArgs } from "react-router-dom";
import { UserService } from "../services/UserService";
import { requireRoles } from "../../../app/router/requireRoles";

export const userLoader = async ({ params }: LoaderFunctionArgs) => {
  requireRoles(["ROLE_ADMIN"])
  const userId = params.userId;
  if (!userId) {
    throw new Response("El ID del usuario no fue proporcionado", {
      status: 400,
    });
  }
  const response = await UserService.getUserById(+userId);
  return response;
};
