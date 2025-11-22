"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/why", label: "Why Choose Us" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link href="/" className="font-bold text-xl">
            LEAFLINE NEXUS
          </Link>
        </motion.div>
        <nav className="hidden md:block space-x-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-2 ${
                path === item.href
                  ? "text-blue-600 underline-anim"
                  : "text-gray-700"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <details>
            <summary className="cursor-pointer">Menu</summary>
            <div className="absolute right-4 mt-2 p-4 bg-white border rounded shadow">
              {nav.map((item) => (
                <div key={item.href} className="py-1">
                  <Link href={item.href}>{item.label}</Link>
                </div>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
