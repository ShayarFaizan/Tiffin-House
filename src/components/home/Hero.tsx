"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "#F5EEE0" }}
    >
      {/* Content row: text left, image right */}
      <div className="flex items-center justify-between px-5 pt-6 pb-0">
        {/* Left: Text content */}
        <div className="flex flex-col gap-3 flex-1 pr-2">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-[26px] leading-[1.18] font-extrabold text-[#1A1A1A]"
          >
            Homemade Meals, Delivered with Care
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="text-[13px] text-[#777777] leading-relaxed"
          >
            Fresh, hygienic and delicious meals delivered to your doorstep.
          </motion.p>

          <Link href="/plans" className="block w-fit">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              whileTap={{ scale: 0.97 }}
              className="mt-1 self-start bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-semibold text-[13px] shadow-md text-center cursor-pointer"
            >
              View Plans
            </motion.div>
          </Link>
        </div>

        {/* Right: Tiffin image — positioned right, slightly overflowing bottom */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative shrink-0"
          style={{ width: 180, height: 200 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=85&w=500"
            alt="Steel Tiffin Box with Homemade Meals"
            fill
            sizes="180px"
            className="object-contain drop-shadow-xl"
            priority
          />
        </motion.div>
      </div>

      {/* Bottom fade to white for smooth transition into Features */}
      <div
        className="h-8 w-full mt-0"
        style={{
          background: "linear-gradient(to bottom, #F5EEE0 0%, #F8F8F8 100%)",
        }}
      />
    </section>
  );
}
