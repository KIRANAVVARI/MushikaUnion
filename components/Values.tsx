"use client";

import { motion } from "framer-motion";

const values = [
  {
    title: "Faith",
    icon: "🙏",
    description:
      "Celebrating Lord Ganesha with devotion and preserving our spiritual traditions.",
  },
  {
    title: "Unity",
    icon: "🤝",
    description:
      "Bringing together families, friends and neighbours through shared celebrations.",
  },
  {
    title: "Community",
    icon: "🏡",
    description:
      "Creating memories and strengthening the bonds of GVP Colony year after year.",
  },
];

export default function Values() {
  return (
    <section className="bg-[#0d1326] py-28 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="tracking-[0.4em] text-amber-400">
            OUR VALUES
          </p>

          <h2
            className="mt-4 text-5xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            What We Stand For
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="rounded-3xl border border-amber-400/20 bg-white/5 p-8 backdrop-blur-md"
            >
              <div className="text-5xl">
                {value.icon}
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-amber-300">
                {value.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-300">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}