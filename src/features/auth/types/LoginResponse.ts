export type Profile = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
};

export type LoginResponse = {
  token: TokenResponse;
  profile: Profile;
};

export type TokenResponse = {
  accessToken: string;
  tokenType: string;
};
