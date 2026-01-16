// import Link from "next/link";
// import { Button } from "./ui/button";
// export default function Navbar() {
//   return (
//     <nav className="sticky top-0 w-full border-b-5 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 z-50">
//       <div className="max-w-7xl mx-auto px-4">
//         <div className="flex items-center">
//           <Link href="/">👩‍🎓mentora</Link>
//         </div>
//         <div className="hidden md:flex items-center space-x-4">
//           <Button
//             variant="ghost"
//             className="flex items-center gap-2 "
//             asChild
//           ></Button>
//           <Button>Home</Button>
//           <Button>signin</Button>
//           <Button>signup</Button>
//         </div>
//       </div>
//     </nav>
//   );
// }

"use client";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ onAuthClick }: any) {
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b bg-background/80 backdrop-blur fixed w-full z-50">
      <div className="flex items-center gap-2">
        <img src="/mentora-logo.svg" className="h-8" />
        <span className="font-bold text-xl">Mentora</span>
      </div>

      <div className="hidden md:flex items-center gap-6">
        <a className="hover:text-primary">Home</a>
        <a className="hover:text-primary">Courses</a>
        <button
          onClick={() => onAuthClick("signin")}
          className="px-4 py-2 rounded-lg border"
        >
          Sign In
        </button>
        <button
          onClick={() => onAuthClick("signup")}
          className="px-4 py-2 rounded-lg bg-primary text-white"
        >
          Sign Up
        </button>
        <ThemeToggle />
      </div>
    </nav>
  );
}
