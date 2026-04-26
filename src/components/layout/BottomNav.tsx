"use client";

import { Home, LayoutGrid, ClipboardList, User } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";

const navItems = [
  { 
    id: "home", 
    label: "Home", 
    icon: ({ size = 24, className }: any) => (
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12.707 2.293a1 1 0 0 0-1.414 0l-9 9a1 1 0 1 0 1.414 1.414L4 12.414V20a2 2 0 0 0 2 2h4v-5a2 2 0 1 1 4 0v5h4a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414l-9-9Z"/>
      </svg>
    ), 
    path: "/" 
  },
  { id: "plans", label: "Plans", icon: LayoutGrid, path: "/plans" },
  { id: "orders", label: "Orders", icon: ClipboardList, path: "/orders" },
  { 
    id: "profile", 
    label: "Profile", 
    icon: ({ size = 24, className }: any) => (
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className={className}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.418 0-8 2.239-8 5v2a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-2c0-2.761-3.582-5-8-5Z"/>
      </svg>
    ), 
    path: "/profile" 
  },
];

export default function BottomNav() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = searchParams ? searchParams.get("tab") || "Veg" : "Veg";

  // Define colors based on active tab for the Plans icon
  const plansColor = activeTab === "Non-Veg" ? "#8B321A" : "#42573B";

  // Hide BottomNav on plan detail pages as they have their own sticky checkout bar
  const isPlanDetailPage = pathname.startsWith("/plans/") && pathname !== "/plans";
  if (isPlanDetailPage) return null;

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 bg-white rounded-t-3xl border-t border-x border-gray-100 px-4 pt-3 pb-5"
      style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.05)" }}
    >
      <div className="flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          
          let currentColor = "#1A1A1A";
          if (item.id === "plans") {
            currentColor = plansColor;
          } else if (item.id === "profile") {
            currentColor = "#42573B";
          } else if (item.id === "orders") {
            currentColor = "#2D7A4A";
          }

          return (
            <Link
              key={item.id}
              href={item.path}
              className="flex flex-col items-center gap-1 flex-1"
            >
              <Icon
                size={22}
                strokeWidth={isActive ? 2.5 : 1.75}
                className={isActive ? "transition-colors duration-300" : "text-[#AAAAAA]"}
                style={{ color: isActive ? currentColor : "#AAAAAA" }}
                fill={isActive ? (item.id === "home" || item.id === "plans" || item.id === "profile" ? currentColor : "none") : "none"}
              />
              <span
                className={`text-[10px] transition-colors duration-300 ${
                  isActive
                    ? "font-bold"
                    : "text-[#AAAAAA] font-medium"
                }`}
                style={{ color: isActive ? currentColor : "#AAAAAA" }}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
