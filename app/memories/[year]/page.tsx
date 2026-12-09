import fs from "fs";
import path from "path";
import Link from "next/link";

import MemoryGallery from "@/components/MemoryGallery";

export const instant = false;

export default async function YearGallery({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;

  const galleryPath = path.join(
    process.cwd(),
    "public",
    "gallery",
    year
  );

  let images: string[] = [];

  if (fs.existsSync(galleryPath)) {
    images = fs
      .readdirSync(galleryPath)
      .filter((file) =>
        /\.(jpg|jpeg|png|webp)$/i.test(file)
      )
      .map((file) => `/gallery/${year}/${file}`);
  }

  return (
    <main className="min-h-screen bg-[#0B1020] py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}

        <div className="mb-12 text-center">
          <p className="tracking-[0.4em] text-amber-400">
            GANESH UTSAV
          </p>

          <h1
            className="mt-4 text-3xl md:text-5xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            {year} Memories
          </h1>

          <p className="mt-4 text-gray-400">
            Relive the beautiful moments of our
            Ganesh Utsav celebrations.
          </p>
        </div>

        {/* Back Button */}

        <div className="mb-10 text-center">
          <Link
            href="/memories"
            className="
              inline-block
              rounded-xl
              border
              border-amber-400/30
              px-6
              py-3
              text-amber-300
              transition
              hover:border-amber-400
              hover:bg-amber-400
              hover:text-black
            "
          >
            ← Back to Archives
          </Link>
        </div>

        {/* Empty State */}

        {images.length === 0 && (
          <div className="text-center text-gray-400">
            No images found for {year}.
          </div>
        )}

        {/* Gallery */}

        {images.length > 0 && (
          <MemoryGallery images={images} />
        )}

      </div>
    </main>
  );
}