"use client";
import { COMPANY } from "@/lib/content";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="container mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold">Welcome to {COMPANY.name}</h1>
          <p className="mt-4 text-lg max-w-3xl">{COMPANY.summary}</p>
          <div className="mt-6 space-x-3">
            <Link
              href="/services"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Our Services
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 border border-gray-300 rounded"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="p-6 border rounded">
            <h3 className="font-semibold">Mission</h3>
            <p className="mt-2">{COMPANY.mission}</p>
          </div>
          <div className="p-6 border rounded">
            <h3 className="font-semibold">Values</h3>
            <p className="mt-2">{COMPANY.values}</p>
          </div>
          <div className="p-6 border rounded">
            <h3 className="font-semibold">Contact</h3>
            <p className="mt-2">Phone: {COMPANY.phones.join(" / ")}</p>
            <p>Email: {COMPANY.email}</p>
          </div>
        </motion.div>
      </section>
    </>
  );
}
