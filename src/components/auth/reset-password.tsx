"use client";

import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel } from "../ui/form";
import { CardWrapper } from "./card-wrapper";
import * as z from "zod";
import { ResetPasswordSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { toast } from "sonner";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";

export const ResetPassword = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  console.log(`Token received: ${token}`);
  const router = useRouter();
  const onSubmit = async (values: z.infer<typeof ResetPasswordSchema>) => {
    if (values.newPassword !== values.confirmPassword) {
      toast.error("Passwords are not matching");
      return;
    }
    try {
      const response = await axios.post(
        "http://localhost:3009/auth/reset-password",
        {
          password: values.confirmPassword,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.data.success) {
        toast.success(response.data.message || "Password changed successfully");
        router.push("/auth/login");
      }
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.message || "Registration failed!");
      } else if (error.request) {
        toast.error("No response from server. Please try again.");
      } else {
        toast.error("An error occurred. Please try again.");
      }
    }
  };

  const form = useForm<z.infer<typeof ResetPasswordSchema>>({
    resolver: zodResolver(ResetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  return (
    <CardWrapper
      headerLabel=""
      backButtonsLabelAndHref={[{ href: "", label: "" }]}
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="enter new password" />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm password</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="confirm password" />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" className="w-full">
            Change password
          </Button>
        </form>
      </Form>
    </CardWrapper>
  );
};
