import { Mail, MapPin, Phone, Server } from "lucide-react";
import { RiTwitterXFill } from "react-icons/ri";
import { FaFacebookF } from "react-icons/fa";
import { AiFillLinkedin } from "react-icons/ai";

import React from "react";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="w-full ">
      <section className="container p-4">
        <div className="grid md:grid-cols-3 gap-4 ">
          <div className=" md:col-span-1 rounded-[10px] border border-[#2e2e2f]  p-2 ">
            <div className="flex flex-col justify-between h-full">
              <div className="p-2">
                <a className="flex  gap-2 items-center">
                  <Server size={22} color="var(--brand-color)" />
                  <span className="brandLogo pt-1 hover:text-brand-color">
                    Geekin Inc
                  </span>
                </a>
                <p>
                  Your Gateway to Modern IT Solutions and Digital Excellence.
                </p>
              </div>
              <NavLink
                className="bg-(--card-gray) border border-black text-center rounded-full py-3 px-4 cursor-pointer"
                to="/contact">
                Get Started
              </NavLink>
            </div>
          </div>
          <div className=" md:col-span-2 rounded-[10px] border border-[#2e2e2f] justify-between p-6">
            <div className="grid grid-rows justify-between gap-4 w-full h-full ">
              <div className="grid md:grid-cols-3 ">
                <div>
                  <h4>Menu</h4>
                  <ul className="footer-nav">
                    <li>
                      <NavLink to="/">Home</NavLink>
                    </li>
                    <li>
                      <NavLink to="/about">About us</NavLink>
                    </li>
                    <li>
                      <NavLink to="/services">Services</NavLink>
                    </li>
                    <li>
                      <NavLink to="/industries">Industries</NavLink>
                    </li>
                    <li>
                      <NavLink to="/contact">Contact us</NavLink>
                    </li>
                  </ul>
                </div>

                <div className="md:col-span-2">
                  <h4>Contact us</h4>
                  <ul className="footer-contact">
                    <li>
                      <Phone size={18} />
                      (000) 500-0001
                    </li>
                    <li>
                      <MapPin size={18} />
                      123 Tech Park Blvd, Suite 400 Toronto, ON M5V 2T6
                    </li>
                    <li>
                      <Mail size={18} />
                      info@geekin.ca
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-between w-full ">
              <div>
                <p className="text-[13px] text-white/30">
                  ©2026 All rights reserved. Term of Use Privacy Policy.
                </p>
              </div>
              <div className="flex gap-3 text-white/40">
                <RiTwitterXFill />

                <FaFacebookF />

                <AiFillLinkedin />
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;
