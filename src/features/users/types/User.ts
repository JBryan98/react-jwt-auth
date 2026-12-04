import type { Role } from "../../roles/type/Role";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  fullName: string;
  admin: boolean;
  roles: Role[];
  enabled: boolean;
};
