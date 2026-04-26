"use client";

import { Menu, Bell } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import Link from "next/link";

interface TopBarProps {
  notificationCount?: number;
}

export default function TopBar({ notificationCount = 3 }: TopBarProps) {
  const { openSidebar } = useSidebar();

  return (
    <div className="flex items-center justify-between px-5 pt-12 pb-4 bg-white">
      <button 
        onClick={openSidebar}
        className="p-1 -ml-1 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <Menu size={26} className="text-[#1A1A1A]" strokeWidth={1.5} />
      </button>

      <Link href="/notifications" className="relative flex items-center justify-center shrink-0">
        <Bell size={24} color="#333333" strokeWidth={1.5} />
        {notificationCount > 0 && (
          <div
            className="absolute -top-1 -right-1 flex items-center justify-center text-[9px] font-bold text-white"
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              backgroundColor: "#E53935",
              border: "2px solid #FFFFFF",
            }}
          >
            {notificationCount}
          </div>
        )}
      </Link>
    </div>
  );
}
