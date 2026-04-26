import { Leaf, ShieldCheck, Truck, CalendarDays } from "lucide-react";

const features = [
  { icon: Leaf, label: "Homemade\nFood" },
  { icon: ShieldCheck, label: "Hygienic &\nSafe" },
  { icon: Truck, label: "On-Time\nDelivery" },
  { icon: CalendarDays, label: "Flexible\nPlans" },
];

export default function Features() {
  return (
    <section className="px-4 mt-2">
      <div className="bg-white rounded-3xl px-3 py-5 border border-gray-100 flex justify-between items-start"
        style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}
      >
        {features.map((feature, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center gap-2.5 text-center flex-1 ${
              idx !== features.length - 1 ? "border-r border-gray-100" : ""
            }`}
          >
            {/* Icon container — subtle rounded square */}
            <div className="w-11 h-11 rounded-2xl bg-[#F7F5F0] flex items-center justify-center text-[#1A1A1A]">
              <feature.icon size={20} strokeWidth={1.5} />
            </div>
            {/* Label — normal case, centered, 2 lines */}
            <span className="text-[10.5px] font-medium leading-tight text-[#444444] whitespace-pre-line">
              {feature.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
