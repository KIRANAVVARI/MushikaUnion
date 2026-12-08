"use client";

import { motion } from "framer-motion";

export default function OurJourney() {
  return (
    <section className="bg-[#0B1020] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-3 tracking-[0.4em] text-amber-400">
            OUR JOURNEY
          </p>

          <h2
            className="text-4xl md:text-5xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Tradition That Unites Us
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg text-gray-300 leading-8">
            Mushika Union was established by the residents of
            GVP Colony, Tadipatri with a shared vision of
            celebrating Lord Ganesha while strengthening
            community bonds, preserving traditions and creating
            unforgettable memories for generations.
          </p>
                </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl border border-amber-400/20 bg-white/5 backdrop-blur-md p-8 text-center"
          >
            <h3 className="text-5xl font-bold text-amber-400">
              20+
            </h3>
            <p className="mt-3 text-gray-300">
              Years of Celebration
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl border border-amber-400/20 bg-white/5 backdrop-blur-md p-8 text-center"
          >
            <h3 className="text-5xl font-bold text-amber-400">
              50+
            </h3>
            <p className="mt-3 text-gray-300">
              Families United
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="rounded-3xl border border-amber-400/20 bg-white/5 backdrop-blur-md p-8 text-center"
          >
            <h3 className="text-5xl font-bold text-amber-400">
              1000+
            </h3>
            <p className="mt-3 text-gray-300">
              Memories Created
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}