"use client";

import { motion } from "framer-motion";
import { galleryImages } from "@/data/gallery";

export default function GalleryPreview() {
  return (
    <section className="bg-[#080d1a] py-28 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="tracking-[0.4em] text-amber-400">
            PHOTO GALLERY
          </p>

          <h2
            className="mt-4 text-5xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Moments of Devotion
          </h2>

          <p className="mt-4 text-gray-400">
            A glimpse into our Ganesh Utsav celebrations
          </p>
        </div>

        <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className="mb-6 overflow-hidden rounded-3xl"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="
                  w-full
                  rounded-3xl
                  object-cover
                  transition
                  duration-700
                  hover:scale-110
                "
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}