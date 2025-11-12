import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "@/context/CartContext";
import { FiShoppingBag } from "react-icons/fi";
import React from "react";

const navLinks = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
  { href: "/admin-preview", label: "Admin" },
];

export function Navbar() {
  const { totalItems, toggleCart } = useCart();
  const router = useRouter();

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur bg-ivory/80 ring-1 ring-bronze/10">
      <div className="container-page flex items-center justify-between py-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl md:text-3xl font-bold tracking-[0.2em] text-vine">
            ZEYNORA
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-vine/85">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`transition-colors hover:text-bronze ${router.pathname === l.href ? "text-bronze" : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <button
          aria-label="Open cart"
          onClick={toggleCart}
          className="relative rounded-full p-3 ring-1 ring-bronze/20 hover:brightness-105 hover:shadow-[0_12px_28px_rgba(246,226,127,0.25)] transition-all"
        >
          <FiShoppingBag className="text-2xl text-bronze" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center rounded-full bg-golden text-vine text-xs font-semibold px-2 py-0.5">
              {totalItems}
            </span>
          )}
        </button>
      </div>
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-bronze/30 to-transparent" />
    </header>
  );
}


