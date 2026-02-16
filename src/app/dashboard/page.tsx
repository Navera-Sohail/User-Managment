// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { BookOpen, Users, BarChart3, LogOut } from "lucide-react";
// import ChangePassword from "@/components/ChangePassword";

// export default function DashboardPage() {
//   const router = useRouter();
//   const [showSetting, setShowSetting] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("accessToken");
//     if (!token) {
//       router.push("/login");
//     }
//   }, [router]);

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
//       {/* Top Navbar */}
//       <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800 shadow">
//         <h1 className="text-2xl font-bold text-indigo-600">Mentora</h1>
//         <div className="flex items-center gap-4">
//           <button
//             onClick={() => setShowSetting(!showSetting)}
//             className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
//           >
//             🔐
//           </button>
//           <button
//             onClick={() => {
//               localStorage.removeItem("accessToken");
//               router.push("/");
//             }}
//             className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
//           >
//             <LogOut size={18} /> Logout
//           </button>
//         </div>
//       </header>

//       {/* Layout */}
//       <div className="flex">
//         {/* Sidebar */}
//         <aside className="w-64 min-h-screen bg-white dark:bg-gray-800 shadow-lg p-6">
//           <nav className="space-y-4">
//             <SidebarItem icon={<BarChart3 />} label="Overview" />
//             <SidebarItem icon={<BookOpen />} label="My Courses" />
//             <SidebarItem icon={<Users />} label="Students" />
//           </nav>
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 p-8 space-y-8">
//           {!showSetting ? (
//             <>
//               {/* Welcome */}
//               <section className="bg-indigo-600 text-white rounded-2xl p-8">
//                 <h2 className="text-3xl font-bold">
//                   Welcome back to Mentora 🎓
//                 </h2>
//                 <p className="mt-2 text-indigo-100">
//                   Continue learning, track your progress, and grow your skills.
//                 </p>
//               </section>

//               {/* Stats */}
//               <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <StatCard title="Enrolled Courses" value="6" />
//                 <StatCard title="Completed Lessons" value="42" />
//                 <StatCard title="Certificates" value="3" />
//               </section>

//               {/* Courses */}
//               <section>
//                 <h3 className="text-xl font-semibold mb-4">Your Courses</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                   <CourseCard
//                     title="Full Stack Web Development"
//                     progress={70}
//                   />
//                   <CourseCard
//                     title="Backend with Node & PostgreSQL"
//                     progress={45}
//                   />
//                   <CourseCard title="System Design Basics" progress={20} />
//                 </div>
//               </section>
//             </>
//           ) : (
//             <ChangePassword />
//           )}
//         </main>
//       </div>
//     </div>
//   );
// }

// function SidebarItem({ icon, label }: { icon: JSX.Element; label: string }) {
//   return (
//     <div className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-indigo-50 dark:hover:bg-gray-700">
//       {icon}
//       <span className="font-medium">{label}</span>
//     </div>
//   );
// }

// function StatCard({ title, value }: { title: string; value: string }) {
//   return (
//     <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
//       <h4 className="text-sm text-gray-500 dark:text-gray-400">{title}</h4>
//       <p className="text-3xl font-bold mt-2">{value}</p>
//     </div>
//   );
// }

// function CourseCard({ title, progress }: { title: string; progress: number }) {
//   return (
//     <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
//       <h4 className="font-semibold mb-2">{title}</h4>
//       <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
//         <div
//           className="bg-indigo-600 h-3 rounded-full"
//           style={{ width: `${progress}%` }}
//         />
//       </div>
//       <p className="text-sm mt-2 text-gray-500">{progress}% completed</p>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Users, BarChart3, LogOut, Lock } from "lucide-react";
import ChangePassword from "@/components/ChangePassword";

export default function DashboardPage() {
  const router = useRouter();
  const [showSetting, setShowSetting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Layout */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-white dark:bg-gray-800 shadow-lg p-6 flex flex-col justify-between">
          <div>
            {/* Logo */}
            <h1 className="text-2xl font-bold text-indigo-600 mb-8">Mentora</h1>

            <nav className="space-y-2">
              <SidebarItem
                icon={<BarChart3 />}
                label="Overview"
                onClick={() => setShowSetting(false)}
              />
              <SidebarItem
                icon={<BookOpen />}
                label="My Courses"
                onClick={() => setShowSetting(false)}
              />
              <SidebarItem
                icon={<Users />}
                label="Students"
                onClick={() => setShowSetting(false)}
              />

              {/* Change Password */}
              <SidebarItem
                icon={<Lock />}
                label="Change Password"
                onClick={() => setShowSetting(true)}
              />
            </nav>
          </div>

          {/* Logout */}
          <button
            onClick={() => {
              localStorage.removeItem("accessToken");
              router.push("/");
            }}
            className="flex items-center gap-2 px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            <LogOut size={18} />
            Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 space-y-8">
          {!showSetting ? (
            <>
              {/* Welcome */}
              <section className="bg-indigo-600 text-white rounded-2xl p-8">
                <h2 className="text-3xl font-bold">
                  Welcome back to Mentora 🎓
                </h2>
                <p className="mt-2 text-indigo-100">
                  Continue learning, track your progress, and grow your skills.
                </p>
              </section>

              {/* Stats */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Enrolled Courses" value="6" />
                <StatCard title="Completed Lessons" value="42" />
                <StatCard title="Certificates" value="3" />
              </section>

              {/* Courses */}
              <section>
                <h3 className="text-xl font-semibold mb-4">Your Courses</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <CourseCard
                    title="Full Stack Web Development"
                    progress={70}
                  />
                  <CourseCard
                    title="Backend with Node & PostgreSQL"
                    progress={45}
                  />
                  <CourseCard title="System Design Basics" progress={20} />
                </div>
              </section>
            </>
          ) : (
            <ChangePassword />
          )}
        </main>
      </div>
    </div>
  );
}

function SidebarItem({
  icon,
  label,
  onClick,
}: {
  icon: JSX.Element;
  label: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-indigo-50 dark:hover:bg-gray-700"
    >
      {icon}
      <span className="font-medium">{label}</span>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
      <h4 className="text-sm text-gray-500 dark:text-gray-400">{title}</h4>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

function CourseCard({ title, progress }: { title: string; progress: number }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
      <h4 className="font-semibold mb-2">{title}</h4>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
        <div
          className="bg-indigo-600 h-3 rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm mt-2 text-gray-500">{progress}% completed</p>
    </div>
  );
}
