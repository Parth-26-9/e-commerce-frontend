import * as z from "zod";

export const LoginSchema = z.object({
  email: z.email({ message: "Email is required" }),
  password: z.string().min(1, { message: "Password is required" }),
});

export const RegistrationSchema = z.object({
  name: z.string({ message: "Name" }).min(2, { message: "Name is required!" }),
  email: z.email({ message: "Email is required" }),
  password: z.string().min(1, { message: "Password is required" }),
});

export const ForgetPasswordSchema = z.object({
  email: z.email({ message: "Email is required" }),
});

export const ResetPasswordSchema = z.object({
  newPassword: z.string().min(1, { message: "Password is required" }),
  confirmPassword: z
    .string()
    .min(1, { message: "Please confirm your password" }),
});
