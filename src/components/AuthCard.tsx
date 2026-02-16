"use client";
import { useState } from "react";
import { loginUser, registerUser } from "@/lib/api";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";

export default function AuthCard() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  async function handleSubmit() {
    if (!form.password) {
      toast.error("login faild");
    }
    if (isLogin) {
      const res = await loginUser({
        username: form.username,
        password: form.password,
      });
      localStorage.setItem("accessToken", res.userData.accessToken);
      toast.success("Login success");
      router.push("/dashboard");
    } else {
      await registerUser(form);
      alert("Account created");
      setIsLogin(true);
    }
  }

  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded shadow">
      <ToastContainer />
      <h2 className="text-2xl font-bold mb-4">
        {isLogin ? "Sign In" : "Create Account"}
      </h2>

      <input
        placeholder="Username"
        className="w-full p-2 mb-3 rounded text-black"
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />

      {!isLogin && (
        <input
          placeholder="Email"
          className="w-full p-2 mb-3 rounded text-black"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
      )}

      <input
        type="password"
        placeholder="Password"
        className="w-full p-2 mb-4 rounded text-black"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white py-2 rounded"
      >
        {isLogin ? "Sign In" : "Sign Up"}
      </button>

      <p
        className="mt-4 text-sm cursor-pointer text-blue-500"
        onClick={() => setIsLogin(!isLogin)}
      >
        {isLogin ? "Create new account" : "Already have an account? Sign in"}
      </p>
      <p
        className="mt-4 text-sm cursor-pointer text-blue-500"
        onClick={() => router.push("/forget-password")}
      >
        {isLogin ? "forget password" : " "}
      </p>
    </div>
  );
}
