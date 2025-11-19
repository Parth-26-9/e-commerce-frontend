"use client";

import { RegistrationForm } from "@/components/auth/registration-form";
import { Poppins } from "next/font/google";
import "./page.css";

const font = Poppins({
  subsets: ["latin"],
  weight: ["600"],
});

export default function Home() {
  return (
    <div className="home">
      <RegistrationForm />
    </div>
  );
}
