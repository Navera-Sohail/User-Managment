"use client";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useRouter } from "next/navigation";

export default function ChangePassword() {
  const router = useRouter();
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleSubmit = async () => {
    if (!form.currentPassword || !form.newPassword || !form.confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      toast.error("password do not match");
      return;
    }
    const res = await fetch("http://localhost:5000/api/change-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      },
      body: JSON.stringify({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      }),
    });
    console.log("FORM STATE 👉", form);

    const data = await res.json();

    if (res.ok && data.logout) {
      localStorage.removeItem("accessToken");
      toast.success("Password changed. Please login again.");

      setTimeout(() => {
        router.push("/auth");
      }, 1500);
    } else {
      toast.error(data);
    }
  };
  return (
    <div className="flex justify-center">
      <ToastContainer />
      <div className="max-w-md bg-white dark:bg-gray-800 p-6 rounded-xl shadow items-center">
        <h2 className="text-xl font-semibold mb-4">Change Password🔐</h2>

        <input
          type="password"
          placeholder="Current password"
          value={form.currentPassword}
          className="w-full mb-3 input p-3 border"
          onChange={(e) =>
            setForm({ ...form, currentPassword: e.target.value })
          }
        />
        <input
          type="password"
          placeholder="new password"
          value={form.newPassword}
          className="w-full mb-3 input p-3 border"
          onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
        />
        <input
          type="password"
          placeholder="confirm new password"
          value={form.confirmPassword}
          className="w-full mb-4 input p-3 border"
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
        />

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Update password
        </button>
      </div>
    </div>
  );
}
