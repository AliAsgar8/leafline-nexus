import React from "react";
import { COMPANY } from "../lib/content";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:justify-between">
          <div>
            <h3 className="font-bold">{COMPANY.name}</h3>
            <p className="mt-2 max-w-md">{COMPANY.summary}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <h4 className="font-semibold">Contact</h4>
            <p className="mt-2">Phone: {COMPANY.phones.join(" / ")}</p>
            <p>Email: {COMPANY.email}</p>
          </div>
        </div>
        <div className="text-sm text-gray-400 mt-6">
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
