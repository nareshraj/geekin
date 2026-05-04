import {
  BadgeDollarSign,
  HeartPlus,
  House,
  Rocket,
  Scale,
  Truck,
} from "lucide-react";
import React from "react";

const WhoWeServe = () => {
  return (
    <section className="relative overflow-hidden py-16 bg-(--card-gray)">
      <div className="container mx-auto">
        <h2 className="text-center">
          Who we <span className="text-(--brand-color)">serve</span>
        </h2>
        <h4 className="text-center text-[18px]">
          Geekin is built for organizations that rely on technology but don’t
          want to build a large internal IT department.
        </h4>
        <div className="grid md:grid-cols-3 mt-8 gap-4">
          {/* card 1 */}
          <div className="bg-black p-4 rounded-2xl">
            <div className="bg-[#2a2828] p-3 w-fit rounded-xl mx-auto">
              <HeartPlus />
            </div>
            <h6>Medical and healthcare practices</h6>
          </div>
          {/* card 2 */}
          <div className="bg-black p-4 rounded-2xl">
            <div className="bg-[#2a2828] p-3 w-fit rounded-xl mx-auto">
              <Scale />
            </div>
            <h6>Professional services (law, accounting, consulting)</h6>
          </div>
          {/* card 3 */}
          <div className="bg-black p-4 rounded-2xl">
            <div className="bg-[#2a2828] p-3 w-fit rounded-xl mx-auto">
              <BadgeDollarSign />
            </div>
            <h6>Retail and hospitality</h6>
          </div>
          {/* card 4 */}
          <div className="bg-black p-4 rounded-2xl">
            <div className="bg-[#2a2828] p-3 w-fit rounded-xl mx-auto">
              <House />
            </div>
            <h6>Real estate and property management</h6>
          </div>
          {/* card 5 */}
          <div className="bg-black p-4 rounded-2xl">
            <div className="bg-[#2a2828] p-3 w-fit rounded-xl mx-auto">
              <Truck />
            </div>
            <h6>Small manufacturers and logistics firms</h6>
          </div>
          {/* card 6 */}
          <div className="bg-black p-4 rounded-2xl">
            <div className="bg-[#2a2828] p-3 w-fit rounded-xl mx-auto">
              <Rocket />
            </div>
            <h6>Startups and distributed teams</h6>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeServe;
