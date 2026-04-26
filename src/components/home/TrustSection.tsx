import { Users, Star } from "lucide-react";

export default function TrustSection() {
  return (
    <section className="px-4 mt-6 mb-4">
      <div
        className="rounded-3xl p-4 flex items-center gap-4 border border-gray-100"
        style={{ 
          backgroundColor: "#FBF9F6",
          boxShadow: "0 2px 16px rgba(0,0,0,0.06)" 
        }}
      >
        {/* Icon circle */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: "#E9DEC9" }}
        >
          <Users size={22} strokeWidth={1.5} className="text-[#1A1A1A]" />
        </div>

        {/* Text content */}
        <div>
          <p className="text-[14px] font-bold text-[#1A1A1A] leading-snug">
            Trusted by 1000+ Happy Customers
          </p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-[13px] font-semibold text-[#1A1A1A]">4.8/5</span>
            <span className="text-[12px] text-[#555555]">(120+ Reviews)</span>
            {/* Stars: 4 filled, 1 half/outline */}
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  size={13}
                  fill="#BC7617"
                  stroke="#BC7617"
                  strokeWidth={1}
                />
              ))}
              <Star
                size={13}
                fill="none"
                stroke="#BC7617"
                strokeWidth={1.5}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
