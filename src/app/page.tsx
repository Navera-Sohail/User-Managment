"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AuthModal from "@/components/AuthModel";
import { createContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ForgetPassword from "@/components/ForgetPassword";
import ResetPassword from "@/components/resetPassword";

export const UserContext = createContext<any>(null);
export default function HomePage() {
  const [authType, setAuthType] = useState<"signin" | "signup" | null>(null);

  return (
    <main>
      <Hero />
      <nav />
      {authType && (
        <AuthModal
          type={authType}
          onClose={() => setAuthType(null)}
          onSwitch={(t: any) => setAuthType(t)}
        />
      )}
      <BrowserRouter>
        <Routes>
          <Route path="/forget-password" element={<ForgetPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
        </Routes>
      </BrowserRouter>
    </main>
  );
}
