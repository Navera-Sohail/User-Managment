"use client";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
// import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { UserContext } from "@/app/page";
import { useContext } from "react";

export default function AuthModal({ type, onClose, onSwitch }: any) {
  const { userAuth, setUserAuth } = useContext(UserContext);
  const navigate = useNavigate();
  const handleSubmit = (e: any) => {
    e.preventDefault();
    const serverRoute = type == "sign-in" ? "/signin" : "/signup";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^.{4,}$/;

    const userAuthThroughServer = (serverRoute: any, formData: any) => {
      console.log(
        "full url is here",
        process.env.VITE_SERVER_DOMAIN + serverRoute,
      );
      axios
        .post(process.env.VITE_SERVER_DOMAIN + serverRoute, formData)
        .then(({ data }) => {
          console.log("token is:", data.accessToken);
          sessionStorage.setItem("authToken", data.accessToken);
          setUserAuth(data.user);
          sessionStorage.setItem("user", JSON.stringify(data.user));
          toast.success(
            type === "sign-in"
              ? "logged successed❤️✅"
              : "signup successed❤️✅",
          );
          navigate("/dashboard");
        })
        .catch((err) => {
          toast.error(err.response?.data?.error || "Something went wrong");
        });
    };

    const form = document.getElementById("formElement");

    const formData = {
      fullname: (form as any).fullname?.value || "",
      email: (form as any).email?.value,
      password: (form as any).password?.value,
    };
    let { fullname, email, password } = formData;

    if (type == "sign-up") {
      if (fullname.length < 3) {
        return toast.error("fullname is too short");
      }
    }
    if (!email.length) {
      return toast.error("Enter email");
    }
    if (!emailRegex.test(email)) {
      return toast.error("Email is invalid");
    }
    if (!passwordRegex.test(password)) {
      return toast.error("Password must be at least 4 characters");
    }

    userAuthThroughServer(serverRoute, formData);
  };
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <ToastContainer />
      <div className="bg-background rounded-2xl p-8 w-full max-w-md relative">
        <button onClick={onClose} className="absolute right-4 top-4">
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4">
          {type === "signup" ? "Create Account" : "Welcome Back"}
        </h2>

        <form className="space-y-4">
          {type === "signup" && (
            <input
              placeholder="Full Name"
              className="w-full p-3 border rounded-lg"
            />
          )}
          <input placeholder="Email" className="w-full p-3 border rounded-lg" />
          <input
            placeholder="Password"
            type="password"
            className="w-full p-3 border rounded-lg"
          />

          <button className="w-full bg-primary text-white py-3 rounded-lg">
            {type === "signup" ? "Create Account" : "Sign In"}
          </button>
        </form>

        <p className="text-sm mt-4 text-center">
          {type === "signup" ? "Already have an account?" : "New to Mentora?"}{" "}
          <button
            onClick={() => onSwitch(type === "signup" ? "signin" : "signup")}
            className="text-primary"
          >
            {type === "signup" ? "Sign In" : "Create Account"}
          </button>
        </p>
      </div>
    </div>
  );
}
