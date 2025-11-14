"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import * as z from "zod";
import { LoginSchema } from "@/schemas";
import { Input } from "@/components/ui/input";
import { CardWrapper } from "@/components/auth/card-wrapper";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";
import { authUtils } from "@/components/utils/auth";
import { useRouter, useSearchParams } from "next/navigation";

export const LoginForm = () => {
  const searchParams = useSearchParams();

  const onSubmit = async (values: z.infer<typeof LoginSchema>) => {
    try {
      const response = await axios.post(
        "http://localhost:3009/auth/login",
        values
      );
      if (response.data.accessToken) {
        authUtils.setToken(response.data.accessToken);
        toast.success(response.data.message || "Login successful!");
        await axios.get("http://localhost:3009/user/me", {
          headers: {
            Authorization: `Bearer ${response.data?.accessToken}`,
          },
        });
      } else {
        toast.error("Something is wrong!");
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

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <CardWrapper
      headerLabel="Welcome back"
      backButtonsLabelAndHref={[
        { href: "/auth/registration", label: `Don't have an account?` },
        { href: `/auth/forget-password`, label: `Forgot your password?` },
      ]}
      showSocial
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="john@example.com" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="*****" type="password" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button type="submit" className="w-full">
            Login
          </Button>
        </form>
      </Form>
    </CardWrapper>
  );
};
