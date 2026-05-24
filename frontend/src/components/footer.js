import React, { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";
import SummaryApi from "../common";

const Footer = () => {

  /* ================= STATE ================= */
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= SUBSCRIBE FUNCTION ================= */
  const handleSubscribe = async () => {
    if (!email) {
      alert("Please enter email");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        SummaryApi.emailSubscribe.url, // ✅ your backend route
        {
          method: SummaryApi.emailSubscribe.method,
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      alert(data.message || "Subscribed successfully");
      setEmail("");

    } catch (error) {
      console.error(error);
      alert("Subscription failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="relative mt-20">

      {/* TOP GRADIENT LINE */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

      <div className="bg-white/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-14">

          {/* ================= MAIN GRID ================= */}
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">

            {/* BRAND SECTION */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-2xl font-semibold text-slate-800">
                Epic Store
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed max-w-md">
                A modern ecommerce experience designed for speed,
                simplicity and seamless shopping.
              </p>

              <div className="flex gap-4 pt-2">
                <SocialIcon icon={<FaFacebookF />} />
                <SocialIcon icon={<FaInstagram />} />
                <SocialIcon icon={<FaTwitter />} />
                <SocialIcon icon={<FaGithub />} />
              </div>
            </div>

            <FooterColumn
              title="Company"
              links={["About Us","Careers","Press","Blog"]}
            />

            <FooterColumn
              title="Support"
              links={["Help Center","Contact","FAQs","Report Issue"]}
            />

            <FooterColumn
              title="Legal"
              links={[
                "Privacy Policy",
                "Terms of Service",
                "Refund Policy",
                "Cookies",
              ]}
            />
          </div>

          {/* ================= NEWSLETTER ================= */}
          <div className="mt-14 rounded-2xl bg-gradient-to-r
                          from-slate-900 to-slate-700
                          p-8 text-white flex flex-col
                          md:flex-row md:items-center md:justify-between gap-6">

            <div>
              <h3 className="text-lg font-semibold">
                Stay updated
              </h3>
              <p className="text-sm text-slate-300">
                Get product updates and offers directly in your inbox.
              </p>
            </div>

            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-2 rounded-lg text-black w-full md:w-72 focus:outline-none"
              />

              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="bg-white text-black px-5 py-2 rounded-lg
                           font-medium hover:scale-105 transition
                           disabled:opacity-50"
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </button>
            </div>
          </div>

          {/* ================= BOTTOM BAR ================= */}
          <div className="mt-12 pt-6 border-t border-slate-200
                          flex flex-col md:flex-row
                          items-center justify-between gap-4 text-sm text-slate-500">

            <p>
              © {new Date().getFullYear()} Epic Store. All rights reserved.
            </p>

            <div className="flex gap-6">
              <span className="hover:text-slate-800 cursor-pointer">Privacy</span>
              <span className="hover:text-slate-800 cursor-pointer">Terms</span>
              <span className="hover:text-slate-800 cursor-pointer">Sitemap</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

/* ================= REUSABLE COLUMN ================= */

const FooterColumn = ({ title, links }) => (
  <div>
    <h4 className="font-semibold text-slate-800 mb-4">{title}</h4>

    <ul className="space-y-3 text-sm text-slate-600">
      {links.map((link, index) => (
        <li key={index} className="hover:text-black cursor-pointer transition">
          {link}
        </li>
      ))}
    </ul>
  </div>
);

/* ================= SOCIAL ICON ================= */

const SocialIcon = ({ icon }) => (
  <div className="w-10 h-10 flex items-center justify-center
                  rounded-xl bg-slate-100 text-slate-700
                  hover:bg-black hover:text-white
                  transition cursor-pointer">
    {icon}
  </div>
);

export default Footer;