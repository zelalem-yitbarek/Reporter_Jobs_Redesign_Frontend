"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const steps = [
  {
    step: 1,
    title: "Register Account",
    description: "First register for the account",
  },
  {
    step: 2,
    title: "Find Job",
    description: "Find your job based on your skills",
  },
  {
    step: 3,
    title: "Apply for the job",
    description: "Apply for the job you have searched",
  },
];

export default function HowItWorks() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section ref={ref} className="py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-semibold text-gray-900">How it Works</h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
        {steps.map((item, index) => (
          <motion.div
            key={index}
            variants={variants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: index * 0.25 }}
            className="flex flex-col items-center"
          >
            <p className="text-lg font-medium text-gray-700 mb-1">Step</p>
            <h3 className="text-6xl font-extrabold text-red-700 mb-3">
              {item.step}
            </h3>
            <h4 className="text-2xl font-semibold text-gray-900 border-b-2 border-red-700 pb-1 mb-3">
              {item.title}
            </h4>
            <p className="text-gray-600 text-base">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
