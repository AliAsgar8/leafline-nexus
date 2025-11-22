"use client";

import { COMPANY } from "@/lib/content";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="container mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold">Contact</h2>
        <p className="mt-2">Phone: {COMPANY.phones.join(" / ")}</p>
        <p>Email: {COMPANY.email}</p>

        <div className="mt-6 max-w-md">
          {sent ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded">
              Thank you — your message has been received (demo form).
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <input
                name="name"
                required
                placeholder="Your name"
                value={form.name}
                onChange={onChange}
                className="w-full p-3 border rounded"
              />
              <input
                name="email"
                required
                placeholder="Your email"
                value={form.email}
                onChange={onChange}
                className="w-full p-3 border rounded"
              />
              <textarea
                name="message"
                required
                placeholder="Message"
                value={form.message}
                onChange={onChange}
                className="w-full p-3 border rounded h-28"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded">
                Send Message
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}

// RE
