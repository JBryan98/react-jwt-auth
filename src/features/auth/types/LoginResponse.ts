export type Profile = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
};

export type LoginResponse = {
  token: string;
  profile: Profile;
};
