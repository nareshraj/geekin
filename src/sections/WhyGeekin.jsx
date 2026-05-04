import {
  ArrowUpRight,
  BookLock,
  BriefcaseBusiness,
  UserStar,
} from "lucide-react";
import { RiUserCommunityLine } from "react-icons/ri";

import React from "react";

const WhyGeekin = () => {
  return (
    <section className="relative overflow-hidden py-16">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          {/* left Column */}
          <div>
            <h2>
              Why companies choose
              <span className="text-(--brand-color)"> Geekin</span>
            </h2>
            <h5>
              We design and support IT environments that help you move faster,
              stay secure, and plan confidently.
            </h5>
            <button className="btn cta-brand-btn flex gap-2 items-center mt-6">
              Schedule a Consultation <ArrowUpRight />
            </button>
          </div>

          {/* right Column */}
          <div className="border border-neutral-800 p-4  rounded-sm">
            <div className="grid md:grid-cols-2 gap-4">
              {/* card1 */}
              <div className="md:col-span-2 flex flex-col gap-2 bg-(--card-gray) p-4 rounded-2xl ">
                <div className="bg-[#2a2828] p-3 w-fit rounded-xl">
                  <BriefcaseBusiness />
                </div>
                <h3>Multi‑industry experience </h3>
                <p>
                  We support organizations in healthcare, legal and professional
                  services, retail, real estate, and more, tailoring solutions
                  to your workflows and risk profile.
                </p>
              </div>
              {/* card2 */}
              <div className="flex flex-col gap-2 bg-(--card-gray) p-4 rounded-2xl">
                <div className="bg-[#2a2828] p-3 w-fit rounded-xl">
                  <UserStar />
                </div>
                <h3>Proactive, not break‑fix</h3>
                <p>
                  24/7 monitoring, patching, and maintenance reduce downtime and
                  security incidents instead of just reacting when something
                  fails.
                </p>
              </div>

              {/* card3 */}
              <div className="flex flex-col gap-2 bg-(--card-gray) p-4 rounded-2xl">
                <div className="bg-[#2a2828] p-3 w-fit rounded-xl">
                  <BookLock />
                </div>
                <h3>Security built in </h3>
                <p>
                  Cybersecurity and compliance are woven into every service we
                  deliver, not sold as an afterthought.
                </p>
              </div>

              {/* card4 */}
              <div className="md:col-span-2 flex flex-col bg-(--card-gray) gap-2 p-4 rounded-2xl ">
                <div className="bg-[#2a2828] p-3 w-fit rounded-xl">
                  <RiUserCommunityLine className="w-6 h-6" />
                </div>
                <h3>Straightforward communication </h3>
                <p>
                  You get clear explanations, realistic timelines, and full
                  visibility into your IT roadmap.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="border border-neutral-800 p-4  rounded-sm">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 flex flex-col gap-2 border-2 border-(--brand-color)/50 p-4 rounded-2xl ">
              <BriefcaseBusiness />
              <h3>Multi‑industry experience </h3>
              <p>
                We support organizations in healthcare, legal and professional
                services, retail, real estate, and more, tailoring solutions to
                your workflows and risk profile.
              </p>
            </div>
            <div>
              <BriefcaseBusiness />
              <h3>Multi‑industry experience </h3>
              <p>
                We support organizations in healthcare, legal and professional
                services, retail, real estate, and more, tailoring solutions to
                your workflows and risk profile.
              </p>
            </div>
            <div>
              <BriefcaseBusiness />
              <h3>Multi‑industry experience </h3>
              <p>
                We support organizations in healthcare, legal and professional
                services, retail, real estate, and more, tailoring solutions to
                your workflows and risk profile.
              </p>
            </div>
            <div className="md:col-span-2 flex flex-col gap-2 border-2 border-(--brand-color)/50 p-4 rounded-2xl ">
              <BriefcaseBusiness />
              <h3>Multi‑industry experience </h3>
              <p>
                We support organizations in healthcare, legal and professional
                services, retail, real estate, and more, tailoring solutions to
                your workflows and risk profile.
              </p>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default WhyGeekin;
