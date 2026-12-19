"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-md">
      
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-white">
        
        <h1
          className="text-lg font-bold text-amber-300"
          style={{
            fontFamily: "var(--font-cinzel)",
          }}
        >
          MUSHIKA UNION
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="/memories">Memories</Link>
          <Link href="/donate">Donate</Link>
          <Link href="/donation-status">Track Donation</Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-amber-300 text-2xl"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
  <div
    className="
      md:hidden
      border-t
      border-white/10
      bg-[#0B1020]
      backdrop-blur-xl
    "
  >
    <div className="flex flex-col px-6 py-4">

      <Link
        href="/"
        className="py-4 text-lg text-amber-100 hover:text-amber-300"
        onClick={() => setMenuOpen(false)}
      >
        Home
      </Link>

      <Link
        href="/memories"
        className="py-4 text-lg text-amber-100 hover:text-amber-300"
        onClick={() => setMenuOpen(false)}
      >
        Memories
      </Link>

      <Link
        href="/donate"
        className="py-4 text-lg text-amber-100 hover:text-amber-300"
        onClick={() => setMenuOpen(false)}
      >
        Donate
      </Link>
      <Link
        href="/donation-status"
        className="py-4 text-lg text-amber-100 hover:text-amber-300"
        onClick={() => setMenuOpen(false)}
      >
        Track Donation
      </Link>

    </div>
  </div>
)}

    </nav>
  );
}