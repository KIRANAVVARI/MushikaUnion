import { getGalleryData } from "@/lib/gallery";

export default function GalleryPreview() {
  const galleryData = getGalleryData();

  return (
    <section className="bg-[#080d1a] py-28 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-20 text-center">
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
            Relive our journey through the years
          </p>
        </div>

        {Object.entries(galleryData)
  .sort(([a], [b]) => Number(b) - Number(a))
  .map(
          ([year, images]) => (
            <div key={year} className="mb-24">

              <div className="mb-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-amber-500/30"></div>

                <h3
                  className="text-3xl font-bold text-amber-300"
                  style={{
                    fontFamily:
                      "var(--font-cinzel)",
                  }}
                >
                  Mushika Union {year}
                </h3>

                <div className="h-px flex-1 bg-amber-500/30"></div>
              </div>

              <div className="columns-1 gap-6 md:columns-2 lg:columns-3">

                {images.map((image) => (
                  <div
                    key={image}
                    className="mb-6 overflow-hidden rounded-3xl border border-white/10"
                  >
                    <img
                      src={image}
                      alt=""
                      className="
                        w-full
                        object-cover
                        transition-all
                        duration-700
                        hover:scale-105
                      "
                    />
                  </div>
                ))}

              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}