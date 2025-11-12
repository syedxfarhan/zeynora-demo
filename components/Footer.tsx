import React from "react";
import { FaInstagram, FaXTwitter, FaFacebookF, FaYoutube } from "react-icons/fa6";

export function Footer() {
  const socials = [
    { icon: <FaInstagram />, href: "https://instagram.com" },
    { icon: <FaXTwitter />, href: "https://x.com" },
    { icon: <FaFacebookF />, href: "https://facebook.com" },
    { icon: <FaYoutube />, href: "https://youtube.com" },
  ];
  return (
    <footer className="mt-16 border-t border-bronze/10 bg-ivory">
      <div className="container-page py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-vine/80">
          <div className="text-xl font-bold tracking-[0.2em]">ZEYNORA</div>
          <p className="text-sm mt-1">Luxury. Emotion. Elegance.</p>
        </div>
        <div className="flex items-center gap-4 text-bronze">
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full p-3 ring-1 ring-bronze/20 hover:bg-golden hover:text-vine transition-colors"
            >
              {s.icon}
            </a>
          ))}
        </div>
        <p className="text-xs text-vine/60">© {new Date().getFullYear()} ZEYNORA. All rights reserved.</p>
      </div>
    </footer>
  );
}


