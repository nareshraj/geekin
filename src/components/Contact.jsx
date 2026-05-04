import { BadgeCheck, Mail, MapPin, Phone, Send } from "lucide-react";
import React from "react";

const Contact = () => {
  return (
    <section className="pt-32.5 px-4">
      <div className="container my-5 grid md:grid-cols-3 items-around">
        <div className="md:col-span-2">
          <div className="flex border border-white/35 rounded-full w-fit px-3 py-2 gap-2 items-center">
            <div className="p-1 rounded-full bg-(--brand-color)">
              <BadgeCheck size={18} className="text-black" />
            </div>
            <p>Contact</p>
          </div>
          <div className="flex flex-col ">
            <h1>Contact Detials</h1>
            <p>
              Reach out to Geekin for reliable, scalable, and modern tech
              solutions. Our team is ready to support your next big move.
            </p>
          </div>
        </div>
        <div className="flex justify-end">
          <img src="/contact-hero.png" className="text-center" alt="" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-8 pb-12">
          {/* Form */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur">
            <h2 className="text-xl font-semibold mb-6">Send a message</h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded-lg bg-black/50 border border-white/10 focus:border-yellow-400 outline-none"
              />
              <input
                type="number"
                placeholder="Your Phone Number"
                className="w-full p-3 rounded-lg bg-black/50 border border-white/10 focus:border-yellow-400 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 rounded-lg bg-black/50 border border-white/10 focus:border-yellow-400 outline-none"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-3 rounded-lg bg-black/50 border border-white/10 focus:border-yellow-400 outline-none"></textarea>

              <button
                type="submit"
                className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-full hover:bg-yellow-300 transition">
                Send Message <Send size={16} />
              </button>
            </form>
          </div>

          {/* Contact Info + Image */}
          <div className="flex flex-col gap-6">
            {/* Info Cards */}
            <div className="grid gap-4">
              <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl">
                <Phone className="text-yellow-400" />
                <span>(000) 500-0001</span>
              </div>

              <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl">
                <Mail className="text-yellow-400" />
                <span>info@geekin.com</span>
              </div>

              <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-xl">
                <MapPin className="text-yellow-400" />
                <span>123 Tech Park Blvd, Suite 400</span>
              </div>
            </div>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 group h-full">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692"
                alt="Contact"
                className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent"></div>

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur p-4 rounded-xl text-sm text-gray-200">
                We respond quickly to all inquiries and support requests.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
