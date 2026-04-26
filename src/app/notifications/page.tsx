"use client";

import {
  ArrowLeft,
  Settings,
  Bell,
  Utensils,
  Truck,
  CheckCircle2,
  Tag,
  Calendar,
  Gift,
  Megaphone,
  ChefHat,
  ChevronRight,
  Bike,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import BottomNav from "@/components/layout/BottomNav";

const notifications = [
  {
    id: 1,
    title: "Your meal is being prepared",
    description: "Your lunch (Dal, Jeera Rice, Mix Veg, Salad) is being cooked.",
    time: "10:30 AM",
    type: "Orders",
    isUnread: true,
    icon: <ChefHat size={20} className="text-[#42573B]" />,
    iconBg: "#F1F4F0",
  },
  {
    id: 2,
    title: "Out for delivery",
    description: "Your order is out for delivery and will reach you by 12:30 PM.",
    time: "12:05 PM",
    type: "Orders",
    isUnread: true,
    icon: <Bike size={20} className="text-[#D97706]" />,
    iconBg: "#FFF7ED",
  },
  {
    id: 3,
    title: "Order delivered",
    description: "Your lunch has been delivered. Enjoy your healthy meal!",
    time: "12:32 PM",
    type: "Orders",
    isUnread: true,
    icon: <CheckCircle2 size={20} className="text-[#2D7A4A]" />,
    iconBg: "#F0F9F4",
  },
  {
    id: 4,
    title: "Special offer for you!",
    description: "Get 10% off on your next month plan. Use code: HEALTHY10",
    time: "Yesterday",
    type: "Offers",
    isUnread: true,
    icon: <Tag size={20} className="text-[#7C3AED]" />,
    iconBg: "#F5F3FF",
  },
  {
    id: 5,
    title: "Plan renewed successfully",
    description: "Your Veg Monthly Plan has been renewed successfully.",
    time: "2 days ago",
    type: "Updates",
    isUnread: true,
    icon: <Calendar size={20} className="text-[#2563EB]" />,
    iconBg: "#EFF6FF",
  },
  {
    id: 6,
    title: "Menu updated",
    description: "We've added new delicious meals to this week's menu.",
    time: "3 days ago",
    type: "Updates",
    isUnread: false,
    icon: <Bell size={20} className="text-[#DC2626]" />,
    iconBg: "#FEF2F2",
  },
  {
    id: 7,
    title: "Refer & Earn",
    description: "Refer a friend and get ₹200 off on your next plan.",
    time: "5 days ago",
    type: "Offers",
    isUnread: false,
    icon: <Gift size={20} className="text-[#7C3AED]" />,
    iconBg: "#F5F3FF",
  },
  {
    id: 8,
    title: "No delivery on Sunday",
    description: "There will be no delivery on Sunday. Plan adjusted automatically.",
    time: "1 week ago",
    type: "Updates",
    isUnread: false,
    icon: <Megaphone size={20} className="text-[#0891B2]" />,
    iconBg: "#ECFEFF",
  },
];

const filters = ["All", "Orders", "Offers", "Updates"];

export default function NotificationsPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "All") return notifications;
    return notifications.filter((n) => n.type === activeFilter);
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-[#F8F8F8] pb-24 font-sans">
      {/* HEADER */}
      <div className="bg-white px-5 pt-12 pb-4 flex items-center justify-between sticky top-0 z-10 border-b border-gray-50">
        <div className="flex items-center gap-4">
          <button onClick={() => router.back()} className="p-1 -ml-1">
            <ArrowLeft size={24} className="text-[#1A1A1A]" />
          </button>
          <h1 className="text-[20px] font-bold text-[#1A1A1A]">Notifications</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-[13px] font-semibold text-[#42573B]">
            Mark all as read
          </button>
          <button className="p-1">
            <Settings size={22} className="text-[#1A1A1A]" />
          </button>
        </div>
      </div>

      {/* FILTERS */}
      <div className="px-5 py-4 overflow-x-auto flex gap-2.5 no-scrollbar bg-white border-b border-gray-50">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2.5 rounded-full text-[13px] font-bold transition-all duration-300 whitespace-nowrap ${
              activeFilter === filter
                ? "bg-[#42573B] text-white shadow-md shadow-[#42573B]/20"
                : "bg-white text-[#666666] border border-gray-100 hover:bg-gray-50"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* NOTIFICATIONS LIST */}
      <div className="mt-2 bg-white">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif, index) => (
            <div
              key={notif.id}
              className="flex gap-4 p-5 border-b border-gray-50 last:border-0 animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: notif.iconBg }}
              >
                {notif.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-[15px] font-bold text-[#111111] leading-tight">
                    {notif.title}
                  </h3>
                  <span className="text-[11px] text-[#888888] font-medium ml-2 whitespace-nowrap">
                    {notif.time}
                  </span>
                </div>
                <p className="text-[13px] text-[#666666] leading-relaxed pr-4">
                  {notif.description}
                </p>
              </div>
              {notif.isUnread && (
                <div className="pt-2">
                  <div className="w-2.5 h-2.5 bg-[#2D7A4A] rounded-full" />
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-10 text-center">
            <div className="w-16 h-16 bg-[#F8F8F8] rounded-full flex items-center justify-center mb-4">
              <Bell size={28} className="text-[#CCCCCC]" />
            </div>
            <h3 className="text-[16px] font-bold text-[#111111] mb-1">No notifications</h3>
            <p className="text-[13px] text-[#888888]">
              You don't have any notifications in this category.
            </p>
          </div>
        )}
      </div>

      {/* ENABLE ALERTS BANNER */}
      <div className="px-5 mt-6 mb-8">
        <div className="bg-[#F1F4F0] rounded-[20px] p-5 flex items-center gap-4 border border-[#E2E8E1]">
          <div className="w-12 h-12 bg-[#E2E8E1] rounded-full flex items-center justify-center shrink-0">
            <Bell size={22} className="text-[#42573B]" fill="#42573B" />
          </div>
          <div className="flex-1">
            <h4 className="text-[14px] font-bold text-[#111111] mb-0.5">
              Enable important alerts
            </h4>
            <p className="text-[12px] text-[#666666] pr-2">
              Stay updated with order status, renewals and offers.
            </p>
          </div>
          <button className="bg-[#42573B] text-white px-4 py-2.5 rounded-xl flex items-center gap-1 shrink-0">
            <span className="text-[12px] font-bold">Manage Preferences</span>
            <ChevronRight size={14} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* BOTTOM NAV */}
      <BottomNav />
    </div>
  );
}
