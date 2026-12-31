export type Role = "Admin" | "Doctor" | "Patient";

export interface AuthUser {
  userId: string;
  fullName: string;
  email: string;
  role: Role;
}

export interface AuthResponse extends AuthUser {
  token: string;
  refreshToken: string;
}