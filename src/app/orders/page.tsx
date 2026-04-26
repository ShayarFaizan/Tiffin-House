"use client";

import React from "react";
import {
  Bell,
  Leaf,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Copy,
  Calendar,
  Pause,
  RefreshCw,
  FileText,
  ChefHat,
  Package,
  Bike,
  CheckCircle2,
  ArrowLeftRight,
  History,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import TopBar from "@/components/ui/TopBar";

export default function OrdersPage() {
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
            My Orders
          </h1>
          <p style={{ fontSize: 13, color: "#666666" }}>
            Track, manage and view your orders
          </p>
        </div>
      </div>

      <div className="px-4 space-y-5 mt-4">
        {/* ACTIVE PLAN CARD */}
        <div
          className="p-5"
          style={{
            backgroundColor: "#F4F8F5",
            borderRadius: 24,
            border: "1px solid #DFF0E6",
          }}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <div
                className="inline-flex items-center px-2 py-0.5 rounded-md mb-2"
                style={{ backgroundColor: "#8BC34A" }}
              >
                <span style={{ fontSize: 9, fontWeight: 700, color: "#FFFFFF" }}>
                  Active Plan
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <h2 style={{ fontSize: 20, fontWeight: 800, color: "#111111" }}>
                  Veg Monthly Plan
                </h2>
                <Leaf size={18} color="#2D7A4A" strokeWidth={2.5} />
              </div>
              <p style={{ fontSize: 12, color: "#666666", marginTop: 2 }}>
                30 Days Plan • Started on 27 May 2024
              </p>
            </div>
            <button
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all"
              style={{ backgroundColor: "#E8F5E9" }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: "#2D7A4A" }}>
                View Details
              </span>
              <ChevronRight size={12} color="#2D7A4A" strokeWidth={3} />
            </button>
          </div>

          {/* Today's Meal Sub-card */}
          <div
            className="p-3 mb-5"
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 20,
              boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
            }}
          >
            <div className="flex gap-4">
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "3px solid #F4F8F5",
                }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200&auto=format&fit=crop"
                  alt="Today's Meal"
                  width={80}
                  height={80}
                  className="object-cover"
                />
              </div>
              <div className="flex-1 py-1">
                <div
                  style={{ fontSize: 13, fontWeight: 700, color: "#111111" }}
                >
                  Today's Meal
                </div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#333333",
                    margin: "2px 0 6px",
                  }}
                >
                  Dal, Jeera Rice, Mix Veg, Salad
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={12} color="#666666" />
                  <span style={{ fontSize: 11, color: "#666666" }}>
                    Lunch • 12:30 PM – 1:00 PM
                  </span>
                </div>
              </div>
            </div>

            {/* Tracking Progress */}
            <div className="mt-6 px-2">
              <div className="flex justify-between items-start relative">
                {/* Connector Line */}
                <div
                  className="absolute top-4 left-[10%] right-[10%] h-[1px]"
                  style={{ backgroundColor: "#E0E0E0", zIndex: 0 }}
                />
                
                {/* Step 1: Preparing */}
                <div className="flex flex-col items-center gap-1.5 relative z-10 w-[20%]">
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: "#FCECDD",
                      border: "1px solid #EF8E47",
                    }}
                  >
                    <ChefHat size={16} color="#EF8E47" />
                  </div>
                  <span style={{ fontSize: 9, fontWeight: 800, color: "#EF8E47" }}>Preparing</span>
                  <span style={{ fontSize: 7, color: "#999999", textAlign: "center", lineHeight: 1.2 }}>Our chef is cooking your meal</span>
                </div>

                {/* Step 2: Packed */}
                <div className="flex flex-col items-center gap-1.5 relative z-10 w-[20%]">
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E0E0E0",
                    }}
                  >
                    <Package size={16} color="#AAAAAA" />
                  </div>
                  <span style={{ fontSize: 9, fontWeight: 700, color: "#AAAAAA" }}>Packed</span>
                  <span style={{ fontSize: 7, color: "#999999", textAlign: "center", lineHeight: 1.2 }}>Your meal is being packed</span>
                </div>

                {/* Step 3: Delivery */}
                <div className="flex flex-col items-center gap-1.5 relative z-10 w-[20%]">
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E0E0E0",
                    }}
                  >
                    <Bike size={16} color="#AAAAAA" />
                  </div>
                  <span style={{ fontSize: 9, fontWeight: 700, color: "#AAAAAA" }}>Out for Delivery</span>
                  <span style={{ fontSize: 7, color: "#999999", textAlign: "center", lineHeight: 1.2 }}>On the way to your location</span>
                </div>

                {/* Step 4: Delivered */}
                <div className="flex flex-col items-center gap-1.5 relative z-10 w-[20%]">
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E0E0E0",
                    }}
                  >
                    <CheckCircle2 size={16} color="#AAAAAA" />
                  </div>
                  <span style={{ fontSize: 9, fontWeight: 700, color: "#AAAAAA" }}>Delivered</span>
                  <span style={{ fontSize: 7, color: "#999999", textAlign: "center", lineHeight: 1.2 }}>Enjoy your healthy meal</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <button
              className="flex flex-col items-center justify-center gap-1.5 py-3 bg-white border border-gray-100 rounded-xl"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}
            >
              <div className="flex items-center gap-1.5">
                <Pause size={14} color="#2D7A4A" strokeWidth={2.5} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#333333" }}>Pause Plan</span>
              </div>
            </button>
            <button
              className="flex flex-col items-center justify-center gap-1.5 py-3 bg-white border border-gray-100 rounded-xl"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}
            >
              <div className="flex items-center gap-1.5">
                <RefreshCw size={14} color="#2D7A4A" strokeWidth={2.5} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#333333" }}>Skip Tomorrow</span>
              </div>
            </button>
            <button
              className="flex flex-col items-center justify-center gap-1.5 py-3 bg-white border border-gray-100 rounded-xl"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}
            >
              <div className="flex items-center gap-1.5">
                <FileText size={14} color="#2D7A4A" strokeWidth={2.5} />
                <span style={{ fontSize: 11, fontWeight: 700, color: "#333333" }}>View Full Menu</span>
              </div>
            </button>
          </div>
        </div>

        {/* DELIVERY DETAILS */}
        <div className="p-5 bg-white rounded-3xl border border-gray-100">
          <div className="flex justify-between items-center mb-5">
            <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111111" }}>Today's Delivery Details</h3>
            <button style={{ fontSize: 11, fontWeight: 700, color: "#2D7A4A" }}>View Invoice</button>
          </div>
          
          <div className="grid grid-cols-2 gap-y-6">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                <Clock size={14} color="#333333" />
              </div>
              <div>
                <div style={{ fontSize: 10, color: "#999999", marginBottom: 2 }}>Delivery Time</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#333333" }}>12:30 PM – 1:00 PM</div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                <MapPin size={14} color="#333333" />
              </div>
              <div className="flex-1">
                <div style={{ fontSize: 10, color: "#999999", marginBottom: 2 }}>Delivery Address</div>
                <div className="flex items-start justify-between">
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#333333", lineHeight: 1.3 }}>
                    Room 201, Boys Hostel<br/>ABC University, Main Road,<br/>Indore, MP 452001
                  </div>
                  <ChevronRight size={14} color="#AAAAAA" className="mt-0.5" />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                <Image
                  src="https://images.unsplash.com/photo-1540560085022-d8c50a2715f3?w=100&auto=format&fit=crop&q=60"
                  alt="Rider"
                  width={32}
                  height={32}
                  className="object-cover"
                />
              </div>
              <div>
                <div style={{ fontSize: 10, color: "#999999", marginBottom: 2 }}>Rider Details</div>
                <div className="flex items-center gap-3">
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#333333" }}>Ramesh</div>
                  <button className="w-6 h-6 rounded-full bg-[#F4F8F5] flex items-center justify-center">
                    <Phone size={10} color="#2D7A4A" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center shrink-0">
                <Package size={14} color="#333333" />
              </div>
              <div>
                <div style={{ fontSize: 10, color: "#999999", marginBottom: 2 }}>Order ID</div>
                <div className="flex items-center gap-2">
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#333333" }}>#ORD124567</div>
                  <button><Copy size={12} color="#AAAAAA" /></button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SUBSCRIPTION OVERVIEW */}
        <div className="p-5 bg-white rounded-3xl border border-gray-100">
          <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111111", marginBottom: 5 }}>Subscription Overview</h3>
          <div className="flex items-center gap-1 mb-5">
            <div className="flex gap-0.5">
              {[1, 2].map(i => <div key={i} className="w-1 h-1 rounded-full bg-[#2D7A4A]" />)}
            </div>
          </div>

          <div className="grid grid-cols-3 mb-6">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center mb-2">
                <Calendar size={18} color="#333333" />
              </div>
              <div style={{ fontSize: 9, color: "#999999", marginBottom: 2 }}>Start Date</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#333333" }}>27 May 2024</div>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#F4F8F5] flex items-center justify-center mb-2">
                <Calendar size={18} color="#2D7A4A" />
              </div>
              <div style={{ fontSize: 9, color: "#999999", marginBottom: 2 }}>Days Remaining</div>
              <div style={{ textAlign: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: "#2D7A4A" }}>18 Days</span>
                <div style={{ fontSize: 8, color: "#999999" }}>of 30 Days</div>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center mb-2">
                <Calendar size={18} color="#333333" />
              </div>
              <div style={{ fontSize: 9, color: "#999999", marginBottom: 2 }}>Next Billing Date</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#333333" }}>26 Jun 2024</div>
            </div>
          </div>

          <div className="relative pt-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex-1 h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
                <div className="h-full bg-[#2D7A4A]" style={{ width: "40%" }} />
              </div>
            </div>
            <div className="flex justify-end">
              <span style={{ fontSize: 10, fontWeight: 600, color: "#666666" }}>12/30 Days Completed</span>
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div>
          <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111111", marginBottom: 4, marginLeft: 4 }}>Quick Actions</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: "Pause Subscription", icon: Pause },
              { label: "Change Address", icon: MapPin },
              { label: "Change Plan", icon: ArrowLeftRight },
              { label: "Payment History", icon: History },
            ].map((action, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-white rounded-2xl border border-gray-100 flex items-center justify-center shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-[#F4F8F5] flex items-center justify-center">
                    <action.icon size={18} color="#2D7A4A" />
                  </div>
                </div>
                <span style={{ fontSize: 9, fontWeight: 700, color: "#333333", textAlign: "center" }}>{action.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ORDER HISTORY */}
        <div className="pt-2">
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 style={{ fontSize: 14, fontWeight: 800, color: "#111111" }}>Order History</h3>
            <button style={{ fontSize: 11, fontWeight: 700, color: "#2D7A4A" }}>View All</button>
          </div>

          <div className="space-y-3">
            {[
              { date: "26 May 2024", menu: "Rajma, Rice, Salad, Sweet", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=100&auto=format&fit=crop&q=60" },
              { date: "25 May 2024", menu: "Mix Veg, Roti, Dal, Salad", img: "https://images.unsplash.com/photo-1641873933980-fcff60026f50?w=100&auto=format&fit=crop&q=60" },
              { date: "24 May 2024", menu: "Chole, Rice, Salad, Pickle", img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=100&auto=format&fit=crop&q=60" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-3 bg-white rounded-2xl border border-gray-50">
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                  <Image src={item.img} alt="Past Meal" width={48} height={48} className="object-cover" />
                </div>
                <div className="flex-1">
                  <div style={{ fontSize: 11, color: "#999999", marginBottom: 1 }}>{item.date}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#333333" }}>{item.menu}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-2.5 py-1 rounded-lg" style={{ backgroundColor: "#F4F8F5" }}>
                    <span style={{ fontSize: 10, fontWeight: 800, color: "#2D7A4A" }}>Delivered</span>
                  </div>
                  <ChevronRight size={14} color="#AAAAAA" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
