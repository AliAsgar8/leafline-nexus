"use client";

import { motion } from "framer-motion";

const serviceList = [
  {
    title: "Local Manpower",
    desc: "Providing local workforce solutions to meet daily and long-term needs.",
  },
  {
    title: "Migrant Manpower",
    desc: "Specialized staffing solutions for migrant workers across regions.",
  },
  {
    title: "Skilled / Semi-skilled / Unskilled",
    desc: "We provide skilled, semi-skilled, and unskilled manpower based on client requirements.",
  },
  {
    title: "Workforce Management",
    desc: "Support in workforce deployment, compliance and productivity improvement.",
  },
];

export default function Services() {
  return (
    <section className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold">Services</h2>
        <p className="mt-4">
          We specialize in delivering local and migrant workforce solutions to
          meet the growing requirements of industries across India. With a
          strong focus on reliability, quality, and efficiency, we tailor
          solutions for each client.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {serviceList.map((s) => (
            <motion.div
              key={s.title}
              whileHover={{ scale: 1.02 }}
              className="p-6 border rounded"
            >
              <h4 className="font-semibold">{s.title}</h4>
              <p className="mt-2">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
