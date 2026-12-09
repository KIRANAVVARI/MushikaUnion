"use client";

import { useState } from "react";

import Lightbox from "yet-another-react-lightbox";

import Download from "yet-another-react-lightbox/plugins/download";

import "yet-another-react-lightbox/styles.css";

type Props = {
  images: string[];
};

export default function MemoryGallery({
  images,
}: Props) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
        {images.map((image, idx) => (
          <div
            key={image}
            className="
              mb-6
              cursor-pointer
              overflow-hidden
              rounded-3xl
              border
              border-white/10
            "
            onClick={() => setIndex(idx)}
          >
            <img
              src={image}
              alt=""
              className="
                w-full
                transition-all
                duration-700
                hover:scale-105
              "
            />
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        plugins={[Download]}
        slides={images.map((image) => ({
          src: image,
          download: image,
        }))}
      />
    </>
  );
}