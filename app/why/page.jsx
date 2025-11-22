"use client";

import { COMPANY } from "@/lib/content";
import { motion } from "framer-motion";

const points = [
  "Reliability",
  "Quality",
  "Ethical recruitment",
  "Worker welfare",
  "Compliance with statutory and labor laws",
];

export default function Why() {
  return (
    <section className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold">Why Choose {COMPANY.name}</h2>
        <p className="mt-4">
          We operate with a commitment to ethical recruitment, worker welfare,
          and compliance with all statutory and labor laws, making us a
          dependable partner for businesses seeking sustainable workforce
          solutions.
        </p>
        <ul className="mt-6 list-disc ml-6 space-y-2">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
