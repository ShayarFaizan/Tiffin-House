"use client";

import { Menu, Bell } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import Link from "next/link";

export default function Header() {
  const { openSidebar } = useSidebar();

  return (
    <header className="flex items-center justify-between px-5 py-4 bg-white">
      {/* Hamburger menu */}
      <button 
        onClick={openSidebar}
        className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <Menu size={24} className="text-[#1A1A1A]" strokeWidth={1.5} />
      </button>

      {/* Logo center */}
      <div className="flex items-center gap-2">
        {/* Fork & knife in circle */}
        <div className="w-8 h-8 border-2 border-[#1A1A1A] rounded-full flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Fork left */}
            <path d="M3 2v7c0 1.1.9 2 2 2v11" />
            <path d="M3 2h2" />
            <path d="M5 2v4" />
            {/* Knife/spoon right */}
            <path d="M15 2a5 5 0 0 1 0 10v10" />
          </svg>
        </div>
        <span className="font-bold text-[18px] tracking-tight text-[#1A1A1A]">
          TiffinHouse
        </span>
      </div>

      {/* Notification Bell */}
      <Link href="/notifications" className="p-1 hover:bg-gray-100 rounded-lg transition-colors relative">
        <Bell size={22} className="text-[#333333]" strokeWidth={1.5} />
        <div
          className="absolute top-1 right-1 flex items-center justify-center text-[9px] font-bold text-white"
          style={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            backgroundColor: "#E53935",
            border: "2px solid #FFFFFF",
          }}
        >
          3
        </div>
      </Link>
    </header>
  );
}
