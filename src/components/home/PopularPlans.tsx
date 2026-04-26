"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const plans = [
  {
    id: 1,
    title: "Veg Monthly Plan",
    desc: "Pure veg meals for a healthy lifestyle.",
    price: "2,999",
    bestSeller: true,
    // Indian veg thali — steel plate, rice, dal, sabzi, roti
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 2,
    title: "Non-Veg Monthly Plan",
    desc: "Tasty & protein rich non-veg meals.",
    price: "3,499",
    bestSeller: false,
    // Non-veg Indian meal plate
    image:
      "https://images.unsplash.com/photo-1641873933980-fcff60026f50?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kaWFuJTIwbm9uJTIwdmVnJTIwZm9vZHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 3,
    title: "Diet Plan",
    desc: "Balanced meals for a healthy you.",
    price: "3,199",
    bestSeller: false,
    // Clean healthy grilled plate
    image:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=400",
  },
];

export default function PopularPlans() {
  return (
    <section className="mt-6 px-4">
      {/* Section Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[22px] font-bold text-[#1A1A1A]">Popular Plans</h2>
        <Link href="/plans" className="flex items-center gap-1 text-[13px] font-medium text-[#666666]">
          View All <ArrowRight size={14} strokeWidth={2} />
        </Link>
      </div>

      {/* 3-column card grid */}
      <div className="grid grid-cols-3 gap-3">
        {plans.map((plan) => (
          <Link key={plan.id} href={`/plans/${plan.id}`}>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
              className="bg-white rounded-2xl p-2.5 border border-gray-100 flex flex-col relative overflow-hidden h-full"
              style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
            >
              {/* BEST SELLER badge */}
              {plan.bestSeller && (
                <div className="absolute top-2 left-2 z-10">
                  <span
                    className="text-[8px] font-bold px-1.5 py-0.5 rounded-full tracking-wide uppercase"
                    style={{ backgroundColor: "#F0E4C4", color: "#8B6914" }}
                  >
                    Best Seller
                  </span>
                </div>
              )}

              {/* Circular food image */}
              <div className="flex justify-center mt-3 mb-2">
                <div
                  className="relative rounded-full overflow-hidden border-2 border-gray-100"
                  style={{ width: 80, height: 80 }}
                >
                  <Image
                    src={plan.image}
                    alt={plan.title}
                    fill
                    sizes="80px"
                    className="object-cover"
                    priority={plan.id === 1}
                  />
                </div>
              </div>

              {/* Plan name */}
              <h3 className="text-[11.5px] font-bold text-[#1A1A1A] leading-tight text-left mb-1">
                {plan.title}
              </h3>

              {/* Description */}
              <p className="text-[9.5px] text-[#888888] leading-snug text-left mb-2.5 line-clamp-2">
                {plan.desc}
              </p>

              {/* Price */}
              <div className="text-left mb-3 mt-auto">
                <span className="text-[12px] font-bold text-[#64441F]">
                  ₹{plan.price}
                </span>
                <span className="text-[9px] text-[#987F61] ml-1">/ month</span>
              </div>

              {/* Choose Plan div styled as button — exact cream #F3F1ED */}
              <div
                className="w-full py-2 rounded-xl text-[10.5px] font-bold text-[#1A1A1A] text-center transition-all active:scale-95 hover:brightness-95"
                style={{ backgroundColor: "#F3F1ED" }}
              >
                Choose Plan
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
