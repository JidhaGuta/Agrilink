"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function Dashboard() {
  const searchParams = useSearchParams();
  const username = searchParams.get("username") || "User";

  const sidebarItems = [
    "Profile",
    "Post Product",
    "AI Advisory",
    "Weather",
    "Your History",
    "Settings",
  ];

  const [content, setContent] = useState("Welcome to your dashboard!");

  return (
    <div className="flex min-h-screen bg-gray-200">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white shadow-lg p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <ul className="flex flex-col gap-4">
          {sidebarItems.map((item) => (
            <li
              key={item}
              onClick={() => setContent(`You selected: ${item}`)}
              className="cursor-pointer px-3 py-2 rounded hover:bg-gray-700 transition"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Main content */}
      <div className="flex-1 p-8 bg-gray-100">
        <h1 className="text-3xl font-bold mb-4">
          Welcome, {username.charAt(0).toUpperCase() + username.slice(1)}!
        </h1>
        <div className="bg-white rounded-xl shadow p-6 min-h-[300px]">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
}
