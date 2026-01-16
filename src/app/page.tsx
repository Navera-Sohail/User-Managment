"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AuthModal from "@/components/AuthModel";

export default function HomePage() {
  const [authType, setAuthType] = useState<"signin" | "signup" | null>(null);

  return (
    <main>
      <Navbar onAuthClick={setAuthType} />
      <Hero onGetStarted={() => setAuthType("signup")} />

      {authType && (
        <AuthModal
          type={authType}
          onClose={() => setAuthType(null)}
          onSwitch={(t: any) => setAuthType(t)}
        />
      )}
    </main>
  );
}
