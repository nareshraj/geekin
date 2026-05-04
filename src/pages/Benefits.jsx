import { DollarSign, Clock, Users } from "lucide-react";
import React from "react";

const Benefits = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: "Predictable Costs",
      desc: "Flat-rate pricing and clear scopes eliminate surprises.",
    },
    {
      icon: Clock,
      title: "Reduced Downtime",
      desc: "Proactive management keeps your business running smoothly.",
    },
    {
      icon: Users,
      title: "Single Accountable Team",
      desc: "One team accountable for your entire IT environment.",
    },
  ];

  return (
    <section className="w-full px-6 py-6">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-2xl border border-yellow-400/30  p-6 shadow-[0_0_30px_rgba(255,200,0,0.05)]">
          <div className="grid md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-yellow-400/20">
            {benefits.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-start gap-4 px-2 md:px-6 py-4">
                  {/* Icon */}
                  <div className="p-5 flex items-center justify-center rounded-full border border-yellow-400/40 bg-yellow-400/10 shadow-[0_0_15px_rgba(255,200,0,0.05)]">
                    <Icon className="text-yellow-400" size={32} />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-white font-semibold text-sm md:text-base">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
