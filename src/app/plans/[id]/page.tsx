"use client";

import {
  ArrowLeft,
  Heart,
  Home,
  ShieldCheck,
  Bike,
  CalendarDays,
  ChevronRight,
  User,
  Clock,
  CalendarOff,
  Utensils,
  MapPin,
  Phone,
  NotebookText,
  ShieldCheck as SecureIcon,
  ArrowRight,
  Leaf,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

const plansData = {
  "1": {
    name: "Veg Monthly Plan",
    description: "Pure veg meals for healthy lifestyle.",
    price: "2,999",
    savings: "500",
    theme: "#F3EEE1",
    border: "#EDE8DA",
    badge: "Veg",
    image:
      "https://images.unsplash.com/photo-1742281257687-092746ad6021?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    weeklyMenu: [
      {
        day: "Mon",
        menu: "Dal, Rice, Salad",
        img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Tue",
        menu: "Paneer, Roti, Chutney",
        img: "https://images.unsplash.com/photo-1565557613262-b91a78734e1d?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Wed",
        menu: "Chole, Rice, Achar",
        img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Thu",
        menu: "Mix Veg, Roti, Salad",
        img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Fri",
        menu: "Rajma, Rice, Sweet",
        img: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Sat",
        menu: "Veg Pulao, Raita",
        img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Sun",
        menu: "Special Veg Meal",
        img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&auto=format&fit=crop&q=60",
      },
    ],
  },
  "2": {
    name: "Non-Veg Monthly Plan",
    description: "Protein rich meals with chicken and eggs.",
    price: "3,499",
    savings: "600",
    theme: "#F3EEE1",
    border: "#EDE8DA",
    badge: "Non-Veg",
    image:
      "https://images.unsplash.com/photo-1641873933980-fcff60026f50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bm9uJTIwdmVnfGVufDB8fDB8fHww",
    weeklyMenu: [
      {
        day: "Mon",
        menu: "Chicken Curry, Rice",
        img: "https://images.unsplash.com/photo-1588166524941-3bf61a7c21df?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Tue",
        menu: "Egg Masala, Roti",
        img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Wed",
        menu: "Fish Fry, Rice",
        img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Thu",
        menu: "Chicken Biryani",
        img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Fri",
        menu: "Butter Chicken, Nan",
        img: "https://images.unsplash.com/photo-1603894584115-f73f2ec851ad?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Sat",
        menu: "Egg Bhurji, Paratha",
        img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Sun",
        menu: "Special Chicken Thali",
        img: "https://images.unsplash.com/photo-1588166524941-3bf61a7c21df?w=200&auto=format&fit=crop&q=60",
      },
    ],
  },
  "3": {
    name: "Diet Plan",
    description: "Low calorie, high fiber balanced meals.",
    price: "3,199",
    savings: "800",
    theme: "#F3EEE1",
    border: "#EDE8DA",
    badge: "Diet",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1074&auto=format&fit=crop",
    weeklyMenu: [
      {
        day: "Mon",
        menu: "Quinoa Salad, Veggies",
        img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Tue",
        menu: "Boiled Eggs, Salad",
        img: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Wed",
        menu: "Sprout Salad, Juice",
        img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Thu",
        menu: "Grilled Paneer, Soup",
        img: "https://images.unsplash.com/photo-1565557613262-b91a78734e1d?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Fri",
        menu: "Fruit Bowl, Nuts",
        img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Sat",
        menu: "Steamed Veg, Oats",
        img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200&auto=format&fit=crop&q=60",
      },
      {
        day: "Sun",
        menu: "Full Healthy Platter",
        img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=200&auto=format&fit=crop&q=60",
      },
    ],
  },
};

export default function PlanDetails() {
  const params = useParams();
  const id = params?.id as string;
  const plan = plansData[id as keyof typeof plansData] || plansData["1"];

  const customizeOptions = [
    { icon: CalendarDays, label: "Start Date", value: "Mon, 27 May 2024" },
    { icon: Utensils, label: "Meal Type", value: plan.badge },
    { icon: User, label: "Portion Size", value: "Regular" },
    { icon: Clock, label: "Delivery Time", value: "Lunch (12 PM – 1 PM)" },
    {
      icon: CalendarOff,
      label: "Skip Days (Optional)",
      value: "0 day selected",
    },
    { icon: Utensils, label: "Special Preference", value: "No Onion" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "#F9F7F4", fontFamily: "Inter, sans-serif" }}
    >
      {/* ── HEADER ── */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-4"
        style={{
          backgroundColor: "#FFFFFF",
          height: 58,
          borderBottom: "1px solid #F0EDE8",
        }}
      >
        <Link href="/" className="flex items-center justify-center w-9 h-9">
          <ArrowLeft size={20} strokeWidth={2} color="#1A1A1A" />
        </Link>
        <h1
          style={{
            fontSize: 17,
            fontWeight: 700,
            color: "#1A1A1A",
            letterSpacing: "-0.2px",
          }}
        >
          {plan.name}
        </h1>
        <button className="flex items-center justify-center w-9 h-9">
          <Heart size={20} strokeWidth={2} color="#1A1A1A" />
        </button>
      </header>

      {/* ── SCROLLABLE BODY ── */}
      <div className="pb-32 space-y-3 px-4 pt-4">
        {/* ── HERO CARD ── */}
        <section
          className="relative overflow-hidden"
          style={{
            backgroundColor: plan.theme,
            borderRadius: 20,
            border: `1px solid ${plan.border}`,
            minHeight: 180,
          }}
        >
          {/* Food image — flush to the right */}
          <div
            className="absolute"
            style={{ right: 7, top: 40, width: 130, height: 130 }}
          >
            <Image
              src={plan.image}
              alt={plan.name}
              fill
              className="object-cover"
              style={{ borderRadius: "50%" }}
              priority
            />
          </div>

          {/* Text content left side */}
          <div className="relative z-10 p-5" style={{ width: "68%" }}>
            {/* 30 Days Badge */}
            <div
              className="inline-flex items-center gap-1 mb-3"
              style={{
                backgroundColor: "#DFF0E6",
                borderRadius: 20,
                paddingLeft: 8,
                paddingRight: 10,
                paddingTop: 3,
                paddingBottom: 3,
              }}
            >
              <Utensils size={10} color="#2D7A4A" strokeWidth={2.5} />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#2D7A4A",
                }}
              >
                30 Days Plan
              </span>
            </div>

            <h2
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: "#111111",
                lineHeight: 1.2,
                marginBottom: 4,
                letterSpacing: "-0.3px",
              }}
            >
              {plan.name}
            </h2>
            <p
              style={{
                fontSize: 12,
                color: "#555555",
                lineHeight: 1.35,
                marginBottom: 10,
                paddingRight: 10,
              }}
            >
              {plan.description}
            </p>

            {/* Price */}
            <div className="flex items-baseline" style={{ marginBottom: 12 }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: "#111111" }}>
                ₹{plan.price}
              </span>
              <span
                style={{
                  fontSize: 13,
                  color: "#666666",
                  marginLeft: 4,
                  fontWeight: 400,
                }}
              >
                / month
              </span>
            </div>

            {/* Savings badge */}
            <div
              className="inline-flex items-center gap-1.5"
              style={{
                backgroundColor: "#DFF0E6",
                borderRadius: 8,
                paddingLeft: 8,
                paddingRight: 10,
                paddingTop: 5,
                paddingBottom: 5,
              }}
            >
              <SecureIcon size={11} color="#2D7A4A" strokeWidth={2} />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#2D7A4A",
                }}
              >
                You save ₹{plan.savings} with this plan
              </span>
            </div>
          </div>
        </section>

        {/* ── FEATURES ROW ── */}
        <section
          className="grid grid-cols-4"
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            border: "1px solid #F0EDE8",
            padding: "14px 8px",
          }}
        >
          {[
            { Icon: Home, label: "Home-style\nFood" },
            { Icon: ShieldCheck, label: "Hygienic\nKitchen" },
            { Icon: Bike, label: "Daily\nDelivery" },
            { Icon: CalendarDays, label: "Flexible\nSkip Option" },
          ].map(({ Icon, label }, i) => (
            <div
              key={i}
              className="flex flex-col items-center text-center gap-2"
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  backgroundColor: "#F5F2EC",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon size={20} color="#333333" strokeWidth={1.5} />
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  color: "#555555",
                  fontWeight: 500,
                  lineHeight: 1.35,
                  whiteSpace: "pre-line",
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </section>

        {/* ── WEEKLY MENU PREVIEW ── */}
        <section
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            border: "1px solid #F0EDE8",
            padding: "16px 0",
          }}
        >
          {/* Header row */}
          <div
            className="flex items-center justify-between"
            style={{ paddingLeft: 16, paddingRight: 16, marginBottom: 14 }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, color: "#111111" }}>
              Weekly Menu Preview
            </span>
            <button
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "#2D7A4A",
                border: "1.5px solid #2D7A4A",
                borderRadius: 8,
                paddingLeft: 10,
                paddingRight: 10,
                paddingTop: 4,
                paddingBottom: 4,
                backgroundColor: "transparent",
              }}
            >
              View Full Menu
            </button>
          </div>

          {/* Horizontal scroll */}
          <div
            className="flex overflow-x-auto gap-2.5 scrollbar-hide"
            style={{ paddingLeft: 16, paddingRight: 16, paddingBottom: 4 }}
          >
            {plan.weeklyMenu.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center shrink-0"
                style={{ minWidth: 72 }}
              >
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 700,
                    color: "#111111",
                    marginBottom: 2,
                  }}
                >
                  {item.day}
                </span>
                <span
                  style={{
                    fontSize: 9,
                    color: "#777777",
                    lineHeight: 1.3,
                    minHeight: 24,
                    marginBottom: 6,
                  }}
                >
                  {item.menu}
                </span>
                <div
                  className="relative"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "1.5px solid #F0EDE8",
                  }}
                >
                  <Image
                    src={item.img}
                    alt={item.day}
                    fill
                    className="object-cover"
                    sizes="52px"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CUSTOMIZE YOUR PLAN ── */}
        <section
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            border: "1px solid #F0EDE8",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "14px 16px",
              borderBottom: "1px solid #F5F2EE",
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, color: "#111111" }}>
              Customize Your Plan
            </span>
          </div>

          {customizeOptions.map((opt, i) => (
            <button
              key={i}
              className="w-full flex items-center justify-between"
              style={{
                padding: "13px 16px",
                borderBottom:
                  i < customizeOptions.length - 1
                    ? "1px solid #F7F5F1"
                    : "none",
                backgroundColor: "transparent",
              }}
            >
              <div className="flex items-center gap-3">
                <opt.icon size={17} color="#777777" strokeWidth={1.6} />
                <span style={{ fontSize: 13.5, color: "#333333" }}>
                  {opt.label}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <span
                  style={{
                    fontSize: 13,
                    color: "#666666",
                    fontWeight: 400,
                  }}
                >
                  {opt.value}
                </span>
                <ChevronRight size={15} color="#AAAAAA" strokeWidth={2} />
              </div>
            </button>
          ))}
        </section>

        {/* ── DELIVERY DETAILS + PRICE SUMMARY SIDE BY SIDE ── */}
        <div className="flex gap-3">
          {/* Delivery Details */}
          <section
            className="flex-1"
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              border: "1px solid #F0EDE8",
              padding: 16,
            }}
          >
            <div
              className="flex items-center justify-between"
              style={{ marginBottom: 14 }}
            >
              <span style={{ fontSize: 14, fontWeight: 700, color: "#111111" }}>
                Delivery Details
              </span>
              <button
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: "#2D7A4A",
                  background: "none",
                  border: "none",
                }}
              >
                Edit
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin
                  size={15}
                  color="#777777"
                  strokeWidth={1.6}
                  style={{ marginTop: 2, flexShrink: 0 }}
                />
                <div>
                  <div
                    style={{
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: "#111111",
                      marginBottom: 2,
                    }}
                  >
                    Home
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: "#666666",
                      lineHeight: 1.5,
                    }}
                  >
                    Room 201, Boys Hostel,
                    <br />
                    ABC University, Main Road,
                    <br />
                    Indore, MP 452001
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone size={15} color="#777777" strokeWidth={1.6} />
                <span style={{ fontSize: 12, color: "#444444" }}>
                  +91 8319449833
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <NotebookText size={15} color="#777777" strokeWidth={1.6} />
                <span style={{ fontSize: 12, color: "#444444" }}>
                  Leave at reception
                </span>
              </div>
            </div>
          </section>

          {/* Price Summary */}
          <section
            className="flex-1"
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              border: "1px solid #F0EDE8",
              padding: 16,
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: "#111111",
                display: "block",
                marginBottom: 14,
              }}
            >
              Price Summary
            </span>

            <div className="space-y-2.5" style={{ marginBottom: 12 }}>
              <div className="flex justify-between">
                <span style={{ fontSize: 12, color: "#666666" }}>
                  Plan Price (30 Days)
                </span>
                <span style={{ fontSize: 12, color: "#222222" }}>
                  ₹{plan.price}
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ fontSize: 12, color: "#666666" }}>
                  Delivery Charge
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#2D7A4A",
                  }}
                >
                  FREE
                </span>
              </div>
              <div className="flex justify-between">
                <span style={{ fontSize: 12, color: "#666666" }}>GST</span>
                <span style={{ fontSize: 12, color: "#222222" }}>Included</span>
              </div>
            </div>

            <div
              style={{
                borderTop: "1.5px dashed #E8E4DE",
                paddingTop: 10,
                marginBottom: 12,
              }}
            >
              <div className="flex justify-between items-center">
                <span
                  style={{ fontSize: 13.5, fontWeight: 700, color: "#111111" }}
                >
                  Total Payable
                </span>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#2D7A4A",
                  }}
                >
                  ₹{plan.price}
                </span>
              </div>
            </div>

            {/* Secure Payments badge */}
            <div
              className="flex items-center justify-center gap-1.5"
              style={{
                backgroundColor: "#F4F8F5",
                borderRadius: 10,
                paddingTop: 8,
                paddingBottom: 8,
                border: "1px solid #E0EDE4",
              }}
            >
              <SecureIcon size={12} color="#2D7A4A" strokeWidth={2} />
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 600,
                  color: "#444444",
                }}
              >
                100% Secure Payments
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* ── STICKY BOTTOM BAR ── */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50"
        style={{
          backgroundColor: "#FFFFFF",
          borderTop: "1px solid #EDEAE4",
          paddingLeft: 16,
          paddingRight: 16,
          paddingTop: 12,
          paddingBottom: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Left: price */}
        <div>
          <div className="flex items-baseline gap-1">
            <span style={{ fontSize: 20, fontWeight: 800, color: "#111111" }}>
              ₹{plan.price}
            </span>
            <span style={{ fontSize: 12, color: "#888888" }}>/ month</span>
          </div>
          <span style={{ fontSize: 10.5, color: "#AAAAAA" }}>
            Total (All inclusive)
          </span>
        </div>

        {/* Right: CTA button */}
        <button
          className="flex items-center gap-2"
          style={{
            backgroundColor: "#111111",
            color: "#FFFFFF",
            borderRadius: 14,
            paddingLeft: 22,
            paddingRight: 22,
            paddingTop: 14,
            paddingBottom: 14,
            fontSize: 14,
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
          }}
        >
          Continue to Pay
          <ArrowRight size={16} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
