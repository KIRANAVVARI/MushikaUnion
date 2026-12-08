"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B1020] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1020] via-[#121b33] to-black" />

      <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-28 text-center">
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Image
            src="/logo.png"
            alt="Mushika Union"
            width={180}
            height={180}
            className="mx-auto drop-shadow-[0_0_40px_rgba(212,175,55,0.6)]"
          />
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="
            mt-10
            text-5xl
            md:text-8xl
            font-bold
            tracking-[0.2em]
            text-transparent
            bg-clip-text
            bg-gradient-to-r
            from-yellow-200
            via-yellow-400
            to-amber-600
            drop-shadow-lg
            "
            style={{
            fontFamily: "var(--font-cinzel)",
            }}
        >
          MUSHIKA UNION
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="
            mt-6
            text-lg
            md:text-2xl
            text-amber-200
            tracking-widest
            "
        >
          GVP Colony | Tadipatri
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="
            mt-3
            text-lg
            md:text-2xl
            text-amber-200
            tracking-widest
            "
        >
          Faith • Unity • Tradition
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 max-w-2xl text-lg text-gray-300"
        >
          Celebrating Lord Ganesha through faith,
          devotion, culture, unity and unforgettable
          community memories.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex gap-4"
        >
          <button className="rounded-xl bg-amber-500 px-8 py-4 font-semibold text-black transition hover:scale-105">
            Explore Memories
          </button>

          <button className="rounded-xl border border-amber-400 px-8 py-4 text-amber-300 transition hover:bg-amber-400 hover:text-black">
            Support Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}