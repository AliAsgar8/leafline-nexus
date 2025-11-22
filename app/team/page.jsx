"use client";

import { COMPANY } from "@/lib/content";
import { motion } from "framer-motion";

export default function Team() {
  return (
    <section className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold">Team</h2>
        <p className="mt-4">
          {COMPANY.name} is guided by a dynamic team of directors who bring
          extensive experience, strategic vision, and leadership excellence.
          Together, they are dedicated to driving innovation, ensuring quality,
          and positioning the company as a trusted name in the sector.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMPANY.directors.map((name) => (
            <motion.div
              key={name}
              whileHover={{ y: -5 }}
              className="p-6 border rounded text-center"
            >
              <div className="h-24 w-24 rounded-full bg-gray-200 mx-auto flex items-center justify-center">
                {name.split(" ")[0][0]}
              </div>
              <h4 className="mt-4 font-semibold">{name}</h4>
              <p className="text-sm mt-2">Director</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
