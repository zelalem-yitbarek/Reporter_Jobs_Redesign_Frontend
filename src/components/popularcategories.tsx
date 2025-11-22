"use client";
import React from "react";
import { ChevronRight } from "lucide-react";

const Popularcategories = () => {
  const categories = [
    "Accounting and Finance",
    "Admin, Secretarial and Clerk",
    "Agriculture",
    "Architecture and Construction",
    "Automotive",
    "Banking & Insurance",
    "Accounting and Finance",
    "Admin, Secretarial and Clerk",
    "Agriculture",
  ];

  return (
    <section className="bg-[#f8f8f6] py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-12">
        Popular Categories
      </h2>

      {/* Category Boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-6 justify-items-center">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex items-center justify-between w-[340px] sm:w-[380px] border border-red-600 text-black font-medium px-5 py-2 rounded-full 
                       cursor-pointer transition-all duration-300 
                       hover:bg-red-700 hover:text-white hover:shadow-lg"
          >
            <span className="text-[15px]">{category}</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        ))}
      </div>

      {/* Right-Aligned Link */}
      <div className="mt-10 flex justify-end pr-10">
        <a
          href="#"
          className="text-red-600 font-medium hover:text-red-800 transition-colors duration-300"
        >
          View All Categories &gt;&gt;&gt;
        </a>
      </div>
    </section>
  );
};

export default Popularcategories;
