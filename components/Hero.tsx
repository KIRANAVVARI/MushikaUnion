"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B1020] text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1020] via-[#121b33] to-black" />

      {/* Glow Effects */}
      <div className="absolute left-4 top-20 h-48 w-48 rounded-full bg-amber-500/20 blur-3xl md:left-20 md:h-72 md:w-72" />
      <div className="absolute bottom-20 right-4 h-48 w-48 rounded-full bg-orange-500/20 blur-3xl md:right-20 md:h-72 md:w-72" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-32 text-center">

        {/* Logo */}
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
            className="
              mx-auto
              w-[120px]
              sm:w-[150px]
              md:w-[180px]
              drop-shadow-[0_0_40px_rgba(212,175,55,0.6)]
            "
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="
            mt-8
            text-4xl
            sm:text-5xl
            md:text-8xl
            font-bold
            tracking-[0.08em]
            md:tracking-[0.2em]
            text-transparent
            bg-clip-text
            bg-gradient-to-r
            from-yellow-200
            via-yellow-400
            to-amber-600
            leading-tight
          "
          style={{
            fontFamily: "var(--font-cinzel)",
          }}
        >
          MUSHIKA UNION TADIPATRI
        </motion.h1>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="
            mt-5
            px-2
            text-sm
            sm:text-lg
            md:text-2xl
            text-amber-200
            tracking-[0.2em]
            md:tracking-widest
          "
        >
          GVP Colony • Tadipatri
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="
            mt-3
            px-2
            text-sm
            sm:text-lg
            md:text-2xl
            text-amber-300
          "
        >
          Faith • Unity • Tradition
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="
            mt-8
            max-w-2xl
            px-2
            text-base
            md:text-lg
            leading-8
            text-gray-300
          "
        >
          Celebrating Lord Ganesha through faith,
          devotion, culture, unity and unforgettable
          community memories that bring generations
          of GVP Colony together every year.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="
            mt-10
            flex
            flex-col
            sm:flex-row
            gap-4
            justify-center
            w-full
            sm:w-auto
          "
        >
          <Link
            href="/memories"
            className="
            rounded-xl
            bg-amber-500
            px-8
            py-4
            font-semibold
            text-black
            transition
            hover:scale-105
            "
          >
            Explore Memories
          </Link>


          <Link
            href="/donate"
            className="
            rounded-xl
            border
            border-amber-400
            px-8
            py-4
            text-amber-300
            transition
            hover:bg-amber-400
            hover:text-black
            "
          >
            Support Us
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
