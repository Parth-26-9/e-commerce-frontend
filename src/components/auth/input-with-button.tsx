"use client";

import { Form } from "../ui/form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ForgetPasswordSchema } from "@/schemas";
import { toast } from "sonner";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormControl, FormField, FormItem, FormLabel } from "../ui/form";
import { CardWrapper } from "./card-wrapper";
import { useState } from "react";

export function InputWithButton() {
  const [btnText, setBtnText] = useState("send");

  const onSubmit = async (values: z.infer<typeof ForgetPasswordSchema>) => {
    try {
      const response = await axios.post(
        "http://localhost:3009/auth/forget-password",
        values
      );
      if (!response.data.success) {
        toast.error(response.data.message);
      }
      if (response.data.success) {
        toast.success(response.data.message);
        setBtnText("sent");
      }
    } catch (error: any) {
      if (error.response) {
        toast.error(error.response.data.message || "Forget password failed!");
      } else if (error.request) {
        toast.error("No response from server. Please try again.");
      } else {
        toast.error("An error occurred. Please try again.");
      }
    }
  };

  const form = useForm<z.infer<typeof ForgetPasswordSchema>>({
    resolver: zodResolver(ForgetPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  return (
    <CardWrapper headerLabel="Forget password" backButtonsLabelAndHref={[]}>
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
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              {btnText}
            </Button>
          </div>
        </form>
      </Form>
    </CardWrapper>
  );
}
