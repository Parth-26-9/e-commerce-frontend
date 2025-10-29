'use client';

import { useRouter, useSearchParams } from "next/navigation";
import { authUtils } from "../utils/auth";
import { toast } from "sonner";
import { useEffect } from "react";

export const AuthCallback = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get("token");

  useEffect(() => {
    if (token) {
      authUtils.setToken(token);
      toast.success("Login successfully");
      router.push("auth/login");
    } else {
      router.push("/auth/login");
    }
  }, [token, router]);

  return <span>Authenticating...</span>;
};
