"use client";
export default function AuthModal({ type, onClose, onSwitch }: any) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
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
