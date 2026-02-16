"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("accessToken"));
  }, [pathname]);

  if (pathname === "/auth" || pathname === "/login") {
    return null;
  }

  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow bg-white dark:bg-gray-900">
      {/* Logo */}
      <h1
        className="text-2xl font-bold text-blue-600 cursor-pointer"
        onClick={() => router.push("/")}
      >
        Mentora
      </h1>

      {/* RIGHT SIDE */}
      <div className="flex gap-6 items-center">
        {/* HOME NAVBAR */}
        {!isLoggedIn && (
          <>
            <Link
              href="/auth"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Sign In
            </Link>
          </>
        )}

        {/* DASHBOARD NAVBAR */}
        {isLoggedIn && (
          <>
            <Link href="/" className="text-gray-500">
              Home
            </Link>
            <Link href="/" className="text-gray-500">
              Courses
            </Link>
            {!isDashboard && (
              <Link href="/dashboard" className="text-gray-500">
                Dashboard
              </Link>
            )}
            <Link href="/dashboard/settings" className="text-gray-500">
              Settings
            </Link>
          </>
        )}

        {/* THEME BUTTON */}
        <button onClick={toggleTheme} className="text-xl">
          🌙
        </button>
      </div>
    </nav>
  );
}
