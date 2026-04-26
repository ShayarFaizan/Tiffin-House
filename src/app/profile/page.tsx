"use client";

import React from "react";
import {
  Bell,
  Pencil,
  Calendar,
  ChevronRight,
  MapPin,
  CreditCard,
  Globe,
  Pause,
  ArrowLeftRight,
  Utensils,
  HelpCircle,
  MessageSquare,
  Headphones,
  FileText,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import TopBar from "@/components/ui/TopBar";

export default function ProfilePage() {
  return (
    <div
      className="min-h-screen pb-24"
      style={{ backgroundColor: "#F8F8F8", fontFamily: "Inter, sans-serif" }}
    >
      {/* TOP BAR & TITLE */}
      <div className="bg-white pb-6">
        <TopBar notificationCount={3} />
        <div className="px-5 mt-2">
          <h1
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: "#111111",
              letterSpacing: "-0.5px",
              marginBottom: 4,
            }}
          >
            Profile
          </h1>
          <p style={{ fontSize: 13, color: "#666666" }}>
            Manage your account and preferences
          </p>
        </div>
      </div>

      <div className="px-4 space-y-6 mt-4">
        {/* USER INFO CARD */}
        <div
          className="p-4 flex items-center justify-between bg-white rounded-3xl"
          style={{ border: "1px solid #F0F0F0", boxShadow: "0 2px 12px rgba(0,0,0,0.02)" }}
        >
          <div className="flex items-center gap-4">
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: "50%",
                overflow: "hidden",
                backgroundColor: "#FCECDD",
              }}
            >
              <Image
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan"
                alt="Profile Avatar"
                width={72}
                height={72}
                className="object-cover"
              />
            </div>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111111" }}>
                Rohan Sharma
              </h2>
              <p style={{ fontSize: 12, color: "#666666", marginTop: 2 }}>
                +91 98765 43210
              </p>
              <p style={{ fontSize: 12, color: "#666666" }}>
                rohan.sharma@email.com
              </p>
            </div>
          </div>
          <button
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-100"
            style={{ backgroundColor: "#FFFFFF" }}
          >
            <Pencil size={14} color="#42573B" strokeWidth={2.5} />
            <span style={{ fontSize: 12, fontWeight: 700, color: "#333333" }}>
              Edit Profile
            </span>
          </button>
        </div>

        {/* CURRENT PLAN CARD */}
        <div
          className="p-5"
          style={{
            backgroundColor: "#F7F6F2",
            borderRadius: 24,
            border: "1px solid #EBE9E3",
          }}
        >
          <div className="flex justify-between items-start mb-6">
            <div className="flex gap-4">
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "2px solid #FFFFFF",
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200&auto=format&fit=crop"
                  alt="Current Plan"
                  width={64}
                  height={64}
                  className="object-cover"
                />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#888888", marginBottom: 2 }}>Current Plan</div>
                <div className="flex items-center gap-2">
                  <h3 style={{ fontSize: 16, fontWeight: 800, color: "#111111" }}>
                    Veg Monthly Plan
                  </h3>
                  <div className="px-2 py-0.5 rounded-md bg-[#8BC34A]/20">
                    <span style={{ fontSize: 9, fontWeight: 800, color: "#558B2F" }}>Active</span>
                  </div>
                </div>
                <p style={{ fontSize: 11, color: "#666666", marginTop: 2 }}>
                  30 Days Plan • Started on 27 May 2024
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col items-center flex-1">
              <div className="flex items-center gap-1 mb-1">
                <Calendar size={12} color="#42573B" strokeWidth={2.5} />
                <span style={{ fontSize: 13, fontWeight: 800, color: "#111111" }}>18 Days</span>
              </div>
              <span style={{ fontSize: 9, color: "#888888" }}>Days Remaining</span>
            </div>
            
            <div style={{ width: 1, height: 24, backgroundColor: "#E0DDD5" }} />

            <div className="flex flex-col items-center flex-1 text-center">
              <span style={{ fontSize: 13, fontWeight: 800, color: "#111111", marginBottom: 1 }}>26 Jun 2024</span>
              <span style={{ fontSize: 9, color: "#888888" }}>Next Billing Date</span>
            </div>

            <div style={{ width: 1, height: 24, backgroundColor: "#E0DDD5" }} />

            <div className="flex flex-col items-center flex-1">
              <span style={{ fontSize: 13, fontWeight: 800, color: "#111111", marginBottom: 1 }}>₹2,999</span>
              <span style={{ fontSize: 9, color: "#888888" }}>Plan Price</span>
            </div>
          </div>

          <button
            className="w-full mt-6 py-3.5 flex items-center justify-center gap-2 rounded-xl transition-all"
            style={{ backgroundColor: "#42573B" }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: "#FFFFFF" }}>
              Manage Plan
            </span>
            <ChevronRight size={14} color="#FFFFFF" strokeWidth={3} />
          </button>
        </div>

        {/* SETTINGS SECTIONS */}
        <div className="space-y-6">
          {/* Account Settings */}
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111111", marginBottom: 4, marginLeft: 4 }}>Account Settings</h3>
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
              {[
                { title: "My Addresses", desc: "Manage your saved addresses", icon: MapPin },
                { title: "Payment Methods", desc: "Manage cards, UPI and wallets", icon: CreditCard },
                { title: "Notifications", desc: "Manage your notification preferences", icon: Bell },
                { title: "Language", desc: "Choose your preferred language", icon: Globe },
              ].map((item, idx, arr) => (
                <button
                  key={idx}
                  className="w-full p-4 flex items-center justify-between transition-colors active:bg-gray-50"
                  style={{ borderBottom: idx === arr.length - 1 ? "none" : "1px solid #F8F8F8" }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#F4F8F5] flex items-center justify-center shrink-0">
                      <item.icon size={18} color="#42573B" />
                    </div>
                    <div className="text-left">
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#333333" }}>{item.title}</div>
                      <div style={{ fontSize: 11, color: "#999999" }}>{item.desc}</div>
                    </div>
                  </div>
                  <ChevronRight size={16} color="#AAAAAA" />
                </button>
              ))}
            </div>
          </div>

          {/* Subscription & Preferences */}
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111111", marginBottom: 4, marginLeft: 4 }}>Subscription & Preferences</h3>
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
              {[
                { title: "Pause Subscription", desc: "Pause your delivery for a specific period", icon: Pause },
                { title: "Change Plan", desc: "Upgrade, downgrade or change your plan", icon: ArrowLeftRight },
                { title: "Delivery Preferences", desc: "Set your meal, delivery and other preferences", icon: Utensils },
              ].map((item, idx, arr) => (
                <button
                  key={idx}
                  className="w-full p-4 flex items-center justify-between transition-colors active:bg-gray-50"
                  style={{ borderBottom: idx === arr.length - 1 ? "none" : "1px solid #F8F8F8" }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#F4F8F5] flex items-center justify-center shrink-0">
                      <item.icon size={18} color="#42573B" />
                    </div>
                    <div className="text-left">
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#333333" }}>{item.title}</div>
                      <div style={{ fontSize: 11, color: "#999999" }}>{item.desc}</div>
                    </div>
                  </div>
                  <ChevronRight size={16} color="#AAAAAA" />
                </button>
              ))}
            </div>
          </div>

          {/* Support & Legal */}
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111111", marginBottom: 4, marginLeft: 4 }}>Support & Legal</h3>
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
              {[
                { title: "Help Center", desc: "Get help with your orders and account", icon: HelpCircle },
                { title: "FAQs", desc: "Find answers to common questions", icon: MessageSquare },
                { title: "Contact Support", desc: "Chat with us on WhatsApp or Call", icon: Headphones },
                { title: "Terms & Conditions", icon: FileText },
                { title: "Privacy Policy", icon: ShieldCheck },
              ].map((item, idx, arr) => (
                <button
                  key={idx}
                  className="w-full p-4 flex items-center justify-between transition-colors active:bg-gray-50"
                  style={{ borderBottom: idx === arr.length - 1 ? "none" : "1px solid #F8F8F8" }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#F4F8F5] flex items-center justify-center shrink-0">
                      <item.icon size={18} color="#42573B" />
                    </div>
                    <div className="text-left">
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#333333" }}>{item.title}</div>
                      {item.desc && <div style={{ fontSize: 11, color: "#999999" }}>{item.desc}</div>}
                    </div>
                  </div>
                  <ChevronRight size={16} color="#AAAAAA" />
                </button>
              ))}
            </div>
          </div>

          {/* Logout */}
          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden">
            <button
              className="w-full p-4 flex items-center justify-between transition-colors active:bg-red-50"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FDEEEF] flex items-center justify-center shrink-0">
                  <LogOut size={18} color="#D32F2F" />
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#D32F2F" }}>Logout</div>
              </div>
              <ChevronRight size={16} color="#AAAAAA" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
