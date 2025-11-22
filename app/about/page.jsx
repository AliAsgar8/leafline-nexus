"use client";

import { COMPANY } from "@/lib/content";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold">About {COMPANY.name}</h2>
        <p className="mt-4">{COMPANY.summary}</p>
        <h3 className="mt-6 font-semibold">Leadership</h3>
        <p className="mt-2">{COMPANY.directors.join(", ")}</p>
      </motion.div>
    </section>
  );
}
