import {
  BadgeDollarSign,
  Cloud,
  Headset,
  HeartPlus,
  House,
  MonitorCog,
  Network,
  Rocket,
  Scale,
  ShieldCog,
  Truck,
} from "lucide-react";
import { MdBackup } from "react-icons/md";
import { RiTeamFill } from "react-icons/ri";
import { RiHealthBookFill } from "react-icons/ri";

import React from "react";

const Services = () => {
  return (
    <section className="relative overflow-hidden py-16 bg-black">
      <div className="container mx-auto">
        <h2 className="text-center">
          Our <span className="text-(--brand-color)">Services</span>
        </h2>
        <h4 className="text-center text-[18px]">
          Geekin is built for organizations that rely on technology but don’t
          want to build a large internal IT department.
        </h4>
        <div className="grid md:grid-cols-4 mt-8 gap-4">
          {/* card 1 */}
          <div className="bg-[#2a2828] p-4 rounded-2xl">
            <div className="bg-black p-3 w-fit rounded-xl mx-auto">
              <MonitorCog />
            </div>
            <h6>Managed IT Services </h6>
            <p className="text-center">
              Ongoing management and support for your entire IT environment at a
              predictable monthly rate.
            </p>
          </div>
          {/* card 2 */}
          <div className="bg-[#2a2828] p-4 rounded-2xl">
            <div className="bg-black p-3 w-fit rounded-xl mx-auto">
              <Network />
            </div>
            <h6>Network & Infrastructure Management </h6>
            <p className="text-center">
              Design, deployment, and management of the secure, resilient
              networks your business depends on.
            </p>
          </div>
          {/* card 3 */}
          <div className="bg-[#2a2828] p-4 rounded-2xl col-span-1 ">
            <div className="bg-black p-3 w-fit rounded-xl mx-auto">
              <Cloud />
            </div>
            <h6>Cloud & Hybrid Cloud Services </h6>
            <p className="text-center">
              Planning, migration, and optimization for public and hybrid cloud
              platforms.
            </p>
          </div>
          {/* card 4 */}
          <div className="bg-[#2a2828] p-4 rounded-2xl">
            <div className="bg-black p-3 w-fit rounded-xl mx-auto">
              <ShieldCog />
            </div>
            <h6>Cybersecurity & Compliance Readiness </h6>
            <p className="text-center">
              Layered security and practical compliance support for modern
              threats and regulations.
            </p>
          </div>
          {/* card 5 */}
          <div className="bg-[#2a2828] p-4 rounded-2xl ">
            <div className="bg-black p-3 w-fit rounded-xl mx-auto">
              <MdBackup />
            </div>
            <h6>Backup, Disaster Recovery & Business Continuity </h6>
            <p className="text-center">
              Data protection and a clear, tested path to recovery.
            </p>
          </div>
          {/* card 6 */}
          <div className="bg-[#2a2828] p-4 rounded-2xl ">
            <div className="bg-black p-3 w-fit rounded-xl mx-auto">
              <Headset />
            </div>
            <h6>VoIP, Telecom & Collaboration </h6>
            <p className="text-center">
              Modern phone and communication systems that keep your team and
              customers connected.
            </p>
          </div>
          {/* card 7 */}
          <div className="bg-[#2a2828] p-4 rounded-2xl ">
            <div className="bg-black p-3 w-fit rounded-xl mx-auto">
              <RiTeamFill />
            </div>
            <h6>IT Strategy, Consulting & Projects </h6>
            <p className="text-center">
              Virtual CIO/CTO‑level guidance and structured delivery for key
              initiatives.
            </p>
          </div>
          {/* card 8 */}
          <div className="bg-[#2a2828] p-4 rounded-2xl">
            <div className="bg-black p-3 w-fit rounded-xl mx-auto">
              <RiHealthBookFill />
            </div>
            <h6>Specialized IT for Medical & Healthcare </h6>
            <p className="text-center">
              Healthcare‑aware IT that supports clinical workflows and protects
              patient data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
