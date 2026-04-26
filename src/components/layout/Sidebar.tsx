"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Home,
  LayoutGrid,
  ClipboardList,
  User,
  Calendar,
  Pause,
  ArrowLeftRight,
  CreditCard,
  HelpCircle,
  Headphones,
  MessageSquare,
  Info,
  FileText,
  ShieldCheck,
  LogOut,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const menuItems = {
    "MAIN MENU": [
      { id: "home", label: "Home", icon: Home, path: "/" },
      { id: "plans", label: "Plans", icon: LayoutGrid, path: "/plans" },
      { id: "orders", label: "Orders", icon: ClipboardList, path: "/orders" },
      { id: "profile", label: "Profile", icon: User, path: "/profile" },
    ],
    "QUICK ACTIONS": [
      { id: "subscription", label: "My Subscription", icon: Calendar, path: "/profile" },
      { id: "pause", label: "Pause Plan", icon: Pause, path: "/profile" },
      { id: "change", label: "Change Plan", icon: ArrowLeftRight, path: "/profile" },
      { id: "payment", label: "Payment History", icon: CreditCard, path: "/profile" },
    ],
    "SUPPORT": [
      { id: "help", label: "Help Center", icon: HelpCircle, path: "/profile" },
      { id: "contact", label: "Contact Support", icon: Headphones, path: "/profile", subtext: "Chat on WhatsApp or Call" },
      { id: "faqs", label: "FAQs", icon: MessageSquare, path: "/profile" },
    ],
    "MORE": [
      { id: "about", label: "About Us", icon: Info, path: "/profile" },
      { id: "terms", label: "Terms & Conditions", icon: FileText, path: "/profile" },
      { id: "privacy", label: "Privacy Policy", icon: ShieldCheck, path: "/profile" },
    ],
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sidebar Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-[80%] max-w-[320px] bg-[#F9F9F9] z-[70] transition-transform duration-300 ease-out transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ boxShadow: isOpen ? "10px 0 30px rgba(0,0,0,0.1)" : "none" }}
      >
        <div className="flex flex-col h-full overflow-y-auto pb-8">
          {/* Close Button */}
          <div className="px-5 pt-6 pb-2">
            <button
              onClick={onClose}
              className="p-1 -ml-1 flex items-center justify-center text-gray-500 active:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>

          {/* User Info */}
          <div className="px-5 py-4 flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm"
              style={{ backgroundColor: "#FCECDD" }}
            >
              <Image
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan"
                alt="Rohan Sharma"
                width={64}
                height={64}
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-[18px] font-extrabold text-[#111111] leading-tight">
                Rohan Sharma
              </h2>
              <p className="text-[13px] text-[#666666] mb-2">+91 98765 43210</p>
              <Link 
                href="/profile" 
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg shadow-sm active:bg-gray-50 transition-all"
              >
                <User size={12} color="#42573B" strokeWidth={2.5} />
                <span className="text-[11px] font-bold text-[#333333]">View Profile</span>
                <ChevronRight size={10} color="#AAAAAA" />
              </Link>
            </div>
          </div>

          <div className="mt-4 border-t border-gray-100" />

          {/* Menu Sections */}
          <div className="px-3 py-4 space-y-8">
            {Object.entries(menuItems).map(([category, items]) => (
              <div key={category}>
                <h3 className="px-3 mb-2 text-[10px] font-bold text-[#888888] tracking-wider">
                  {category}
                </h3>
                <div className="space-y-1">
                  {items.map((item) => {
                    const isActive = pathname === item.path && item.id !== "home"; // Simplified check
                    return (
                      <Link
                        key={item.id}
                        href={item.path}
                        onClick={onClose}
                        className={`flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all active:scale-[0.98] ${
                          item.id === "orders" ? "bg-[#42573B]/10" : ""
                        }`}
                      >
                        <div 
                          className={`flex items-center justify-center shrink-0 ${
                            item.id === "orders" ? "text-[#42573B]" : "text-[#444444]"
                          }`}
                        >
                          <item.icon size={20} strokeWidth={1.5} />
                        </div>
                        <div className="flex-1">
                          <span className={`text-[14px] font-semibold ${
                            item.id === "orders" ? "text-[#42573B]" : "text-[#333333]"
                          }`}>
                            {item.label}
                          </span>
                          {item.subtext && (
                            <p className="text-[10px] text-[#999999] leading-tight">{item.subtext}</p>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Logout Button */}
          <div className="px-5 mt-auto">
            <button
              className="w-full py-3.5 flex items-center gap-4 rounded-xl border border-red-100 active:bg-red-50 transition-all"
              style={{ backgroundColor: "#FDF4F4" }}
            >
              <div className="w-10 h-10 ml-1 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                <LogOut size={20} color="#D32F2F" />
              </div>
              <span className="text-[14px] font-bold text-[#D32F2F]">Logout</span>
            </button>
            <p className="mt-6 text-center text-[10px] text-[#BBBBBB]">App Version 1.0.0</p>
          </div>
        </div>
      </div>
    </>
  );
}
