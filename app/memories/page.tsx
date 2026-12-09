import Link from "next/link";
import { getAvailableYears } from "@/lib/memories";

export default function MemoriesPage() {
  const years = getAvailableYears();

  return (
    <main className="min-h-screen bg-[#0B1020] py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="tracking-[0.4em] text-amber-400">
            FESTIVAL ARCHIVES
          </p>

          <h1
            className="mt-4 text-5xl font-bold text-amber-100"
            style={{
              fontFamily:
                "var(--font-cinzel)",
            }}
          >
            Mushika Union Memories
          </h1>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {years.map((year) => (
            <Link
              key={year}
              href={`/memories/${year}`}
              className="
                rounded-3xl
                border
                border-amber-400/20
                bg-white/5
                p-12
                text-center
                backdrop-blur-md
                transition-all
                hover:-translate-y-2
              "
            >
              <h2 className="text-5xl font-bold text-amber-300">
                {year}
              </h2>

              <p className="mt-4 text-gray-400">
                View Photos
              </p>

            </Link>
          ))}

        </div>

      </div>
    </main>
  );
}
