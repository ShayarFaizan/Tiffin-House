"use client";

import {
  Headset,
  Leaf,
  Drumstick,
  Salad,
  Calendar,
  Star,
  ArrowRight,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const tabThemes: any = {
  Veg: {
    primary: "#2D7A4A",
    activeBg: "#F4F8F5",
    activeBorder: "#DFF0E6",
    activeText: "#2D7A4A",
    activeIcon: "#2D7A4A",
    cardPopularBg: "#F8FAF8",
    cardPopularBorder: "#DFF0E6",
    priceColor: "#2D7A4A",
    btnPrimaryBg: "#486B33",
    btnSecondaryBg: "#E8F5E9",
    btnSecondaryText: "#2D7A4A",
    badgeBg: "#7D9D65",
    starBg: "#5B8045",
  },
  "Non-Veg": {
    primary: "#8B321A",
    activeBg: "#8B321A",
    activeBorder: "#8B321A",
    activeText: "#FFFFFF",
    activeIcon: "#FFFFFF",
    cardPopularBg: "#FFF8F6",
    cardPopularBorder: "#FADDAE",
    priceColor: "#8B321A",
    btnPrimaryBg: "#8B321A",
    btnSecondaryBg: "#FDF0E9",
    btnSecondaryText: "#8B321A",
    badgeBg: "#C43A1E",
    starBg: "#8B321A",
  },
  Diet: {
    primary: "#1B5E20",
    activeBg: "#E8F5E9",
    activeBorder: "#C8E6C9",
    activeText: "#1B5E20",
    activeIcon: "#1B5E20",
    cardPopularBg: "#F1F8F1",
    cardPopularBorder: "#C8E6C9",
    priceColor: "#1B5E20",
    btnPrimaryBg: "#1B5E20",
    btnSecondaryBg: "#E8F5E9",
    btnSecondaryText: "#1B5E20",
    badgeBg: "#388E3C",
    starBg: "#1B5E20",
  },
};

const plansByTab: any = {
  Veg: [
    {
      id: "weekly-1",
      title: "Veg Weekly Plan",
      duration: "7 Days Plan",
      desc: "Perfect for short-term meal needs.",
      price: "799",
      per: "week",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop",
      popular: false,
      link: "/plans/1",
    },
    {
      id: "1",
      title: "Veg Monthly Plan",
      duration: "30 Days Plan",
      desc: "Save more with our monthly plan.",
      price: "2,999",
      per: "month",
      image:
        "https://images.unsplash.com/photo-1742281257687-092746ad6021?q=80&w=1074&auto=format&fit=crop",
      popular: true,
      badge: "Best Seller",
      link: "/plans/1",
    },
    {
      id: "3",
      title: "Diet Plan",
      duration: "30 Days Plan",
      desc: "Low calorie, high nutrition meals for a healthy you.",
      price: "3,199",
      per: "month",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1074&auto=format&fit=crop",
      popular: false,
      link: "/plans/3",
    },
  ],
  "Non-Veg": [
    {
      id: "nv-weekly",
      title: "Non-Veg Weekly Plan",
      duration: "7 Days Plan",
      desc: "Perfect for short-term meal needs.",
      price: "999",
      per: "week",
      image:
        "https://images.unsplash.com/photo-1588166524941-3bf61a7c21df?q=80&w=800&auto=format&fit=crop",
      popular: false,
      link: "/plans/2",
    },
    {
      id: "2",
      title: "Non-Veg Monthly Plan",
      duration: "30 Days Plan",
      desc: "Balanced non-veg meals for daily nutrition.",
      price: "3,499",
      per: "month",
      image:
        "https://images.unsplash.com/photo-1641873933980-fcff60026f50?w=600&auto=format&fit=crop&q=60",
      popular: true,
      badge: "Best Seller",
      link: "/plans/2",
    },
    {
      id: "nv-protein",
      title: "High Protein Plan",
      duration: "30 Days Plan",
      desc: "Extra protein meals with chicken, eggs & more.",
      price: "3,799",
      per: "month",
      image:
        "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=1074&auto=format&fit=crop",
      popular: false,
      link: "/plans/2",
    },
  ],
  Diet: [
    {
      id: "3-1",
      title: "Standard Diet Plan",
      duration: "30 Days Plan",
      desc: "Low calorie, high nutrition meals for a healthy you.",
      price: "3,199",
      per: "month",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1074&auto=format&fit=crop",
      popular: true,
      badge: "Healthy Choice",
      link: "/plans/3",
    },
    {
      id: "keto",
      title: "Keto Plan",
      duration: "30 Days Plan",
      desc: "Low carb, high healthy fats for weight management.",
      price: "4,499",
      per: "month",
      image:
        "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=1000&auto=format&fit=crop",
      popular: false,
      link: "/plans/3",
    },
  ],
};

import TopBar from "@/components/ui/TopBar";

function PlansContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = searchParams ? searchParams.get("tab") || "Veg" : "Veg";
  const theme = tabThemes[activeTab] || tabThemes.Veg;
  const currentPlans = plansByTab[activeTab] || plansByTab.Veg;

  const handleTabChange = (tab: string) => {
    router.push(`/plans?tab=${tab}`, { scroll: false });
  };

  return (
    <div
      className="min-h-screen pb-24 transition-colors duration-300"
      style={{ backgroundColor: "#FAF9F6", fontFamily: "Inter, sans-serif" }}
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
            Plans
          </h1>
          <p style={{ fontSize: 13, color: "#666666" }}>
            Choose a plan that suits your daily meals
          </p>
        </div>
      </div>

      {/* TABS */}
      <div className="px-5 mb-6">
        <div
          className="flex items-center p-1"
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 14,
            border: "1px solid #F0EDE8",
          }}
        >
          {/* Veg Tab */}
          <button
            onClick={() => handleTabChange("Veg")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl transition-all duration-300"
            style={{
              backgroundColor:
                activeTab === "Veg" ? tabThemes.Veg.activeBg : "transparent",
              border:
                activeTab === "Veg"
                  ? `1px solid ${tabThemes.Veg.activeBorder}`
                  : "1px solid transparent",
            }}
          >
            <Leaf
              size={15}
              color={activeTab === "Veg" ? tabThemes.Veg.activeIcon : "#888888"}
              strokeWidth={2.5}
            />
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color:
                  activeTab === "Veg" ? tabThemes.Veg.activeText : "#888888",
              }}
            >
              Veg
            </span>
          </button>

          {/* Non-Veg Tab */}
          <button
            onClick={() => handleTabChange("Non-Veg")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl transition-all duration-300"
            style={{
              backgroundColor:
                activeTab === "Non-Veg"
                  ? tabThemes["Non-Veg"].activeBg
                  : "transparent",
              border:
                activeTab === "Non-Veg"
                  ? `1px solid ${tabThemes["Non-Veg"].activeBorder}`
                  : "1px solid transparent",
            }}
          >
            <Drumstick
              size={15}
              color={
                activeTab === "Non-Veg"
                  ? tabThemes["Non-Veg"].activeIcon
                  : "#888888"
              }
              strokeWidth={2.5}
            />
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color:
                  activeTab === "Non-Veg"
                    ? tabThemes["Non-Veg"].activeText
                    : "#888888",
              }}
            >
              Non-Veg
            </span>
          </button>

          {/* Diet Tab */}
          <button
            onClick={() => handleTabChange("Diet")}
            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl transition-all duration-300"
            style={{
              backgroundColor:
                activeTab === "Diet" ? tabThemes.Diet.activeBg : "transparent",
              border:
                activeTab === "Diet"
                  ? `1px solid ${tabThemes.Diet.activeBorder}`
                  : "1px solid transparent",
            }}
          >
            <Salad
              size={15}
              color={activeTab === "Diet" ? tabThemes.Diet.activeIcon : "#888888"}
              strokeWidth={2.5}
            />
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color:
                  activeTab === "Diet" ? tabThemes.Diet.activeText : "#888888",
              }}
            >
              Diet
            </span>
          </button>
        </div>
      </div>

      {/* PLANS LIST */}
      <div className="px-5 space-y-4">
        {currentPlans.map((plan: any) => (
          <div
            key={plan.id}
            className="relative p-3.5 flex gap-4 transition-all duration-300"
            style={{
              backgroundColor: plan.popular ? theme.cardPopularBg : "#FFFFFF",
              borderRadius: 18,
              border: plan.popular
                ? `1px solid ${theme.cardPopularBorder}`
                : "1px solid #F0EDE8",
            }}
          >
            {/* Image Section */}
            <div
              className="relative shrink-0"
              style={{
                width: 105,
                height: 105,
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              <Image
                src={plan.image}
                alt={plan.title}
                fill
                className="object-cover"
              />
              {plan.badge && (
                <div
                  className="absolute top-2 left-2 inline-flex items-center gap-1"
                  style={{
                    backgroundColor: theme.badgeBg,
                    padding: "3px 7px",
                    borderRadius: 5,
                  }}
                >
                  <Star size={9} color="#FFFFFF" fill="#FFFFFF" />
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    {plan.badge}
                  </span>
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="flex-1 flex flex-col py-0.5">
              <div className="flex justify-between items-start mb-1.5">
                <h3
                  style={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: "#111111",
                    lineHeight: 1.2,
                  }}
                >
                  {plan.title}
                </h3>
                <button
                  className="shrink-0 flex items-center justify-center ml-2"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    backgroundColor: plan.popular ? theme.starBg : "#F5F5F5",
                  }}
                >
                  <Star
                    size={14}
                    color={plan.popular ? "#FFFFFF" : "#777777"}
                    fill={plan.popular ? "#FFFFFF" : "none"}
                    strokeWidth={plan.popular ? 2 : 1.5}
                  />
                </button>
              </div>

              <div className="flex items-center gap-1.5 mb-2">
                <Calendar size={11.5} color="#666666" strokeWidth={2} />
                <span
                  style={{ fontSize: 11, fontWeight: 500, color: "#666666" }}
                >
                  {plan.duration}
                </span>
              </div>

              <p
                style={{
                  fontSize: 11.5,
                  color: "#666666",
                  lineHeight: 1.4,
                  marginBottom: "auto",
                  paddingRight: 8,
                }}
              >
                {plan.desc}
              </p>

              <div className="flex items-end justify-between mt-3">
                <div className="flex items-baseline gap-1">
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 900,
                      color: theme.priceColor,
                    }}
                  >
                    ₹{plan.price}
                  </span>
                  <span
                    style={{ fontSize: 11, color: "#777777", fontWeight: 500 }}
                  >
                    / {plan.per}
                  </span>
                </div>

                <Link
                  href={plan.link}
                  className="flex items-center gap-1.5"
                  style={{
                    backgroundColor: plan.popular
                      ? theme.btnPrimaryBg
                      : theme.btnSecondaryBg,
                    padding: "7px 12px",
                    borderRadius: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      color: plan.popular ? "#FFFFFF" : theme.btnSecondaryText,
                    }}
                  >
                    Choose Plan
                  </span>
                  <ArrowRight
                    size={12}
                    color={plan.popular ? "#FFFFFF" : theme.btnSecondaryText}
                    strokeWidth={3}
                  />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* REVIEWS BANNER */}
      <div className="px-5 mt-6 mb-10">
        <div
          className="flex items-center gap-4"
          style={{
            backgroundColor: "#F7F5F1",
            borderRadius: 20,
            padding: "18px 22px",
          }}
        >
          <div
            className="flex items-center justify-center shrink-0"
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              backgroundColor: "#E8E4DB",
            }}
          >
            <Users
              size={22}
              color={activeTab === "Non-Veg" ? "#8B321A" : "#2D7A4A"}
              strokeWidth={1.5}
            />
          </div>
          <div>
            <div
              style={{
                fontSize: 13.5,
                fontWeight: 700,
                color: "#111111",
                marginBottom: 2,
              }}
            >
              1000+ Happy Customers
            </div>
            <div className="flex items-center gap-1.5">
              <span style={{ fontSize: 12, fontWeight: 800, color: "#111" }}>
                4.6/5
              </span>
              <span style={{ fontSize: 12, color: "#666" }}>
                (250+ Reviews)
              </span>
              <div className="flex gap-0.5 ml-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={11}
                    color="#D17842"
                    fill={s === 5 ? "none" : "#D17842"}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PlansPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6] p-5">Loading plans...</div>}>
      <PlansContent />
    </Suspense>
  );
}
