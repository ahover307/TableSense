import { z } from "zod";

export enum AuthLevel {
  PLAYER,
  DM,
}

export const UserObjectValidator = z.object({
  token: z.string().trim(),
  username: z.string().trim(),
  firstName: z.string().trim(),
  lastName: z.string().trim(),
  authLevel: z.enum(AuthLevel),
});
export type UserObject = z.infer<typeof UserObjectValidator>;

export const LoginRequestValidator = z.object({
  username: z.string().trim().min(1, { error: "Username is required" }),
  password: z.string().trim().min(1, { error: "Password is required" }),
});
export type LoginRequest = z.infer<typeof LoginRequestValidator>;

