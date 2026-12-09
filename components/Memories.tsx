"use client";
import Link from "next/link";

import { motion } from "framer-motion";

const memories = [
  {
    year: "2026",
    image:
      "/gallery/2026/hero.jpeg",
  },
  {
    year: "2025",
    image:
      "/gallery/2025/hero.jpeg",
  },
  {
    year: "2024",
    image:
      "/gallery/2024/hero.jpeg",
  },
];

export default function Memories() {
  return (
    <section className="bg-[#080d1a] py-28 text-white">
      <div className="mx-auto max-w-7xl px-6">
        
        <div className="text-center">
          <p className="tracking-[0.4em] text-amber-400">
            CELEBRATION ARCHIVE
          </p>

          <h2
            className="mt-4 text-5xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Relive The Memories
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {memories.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group overflow-hidden rounded-3xl border border-amber-400/10 bg-white/5"
            >
              <div className="relative h-[500px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.year}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-0 p-8">
                  <h3 className="text-5xl font-bold text-white">
                    {item.year}
                  </h3>

                  <p className="mt-2 text-amber-300">
                    Ganesh Utsav Memories
                  </p>

                  <Link
                    href={`/memories/${item.year}`}
                    className="
                      inline-block
                      mt-6
                      rounded-xl
                      border
                      border-amber-400
                      px-5
                      py-2
                      text-amber-300
                      transition
                      hover:bg-amber-400
                      hover:text-black
                    "
                  >
                    Explore
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}