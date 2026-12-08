import Link from "next/link";
export default function DonateSection() {
  return (
    <section className="bg-[#111827] py-32 text-white">
      <div className="mx-auto max-w-6xl px-6">

        <div
          className="
            overflow-hidden
            rounded-[40px]
            border
            border-amber-400/20
            bg-gradient-to-br
            from-amber-500/10
            to-white/5
            p-12
            backdrop-blur-xl
          "
        >
          <div className="text-center">

            <p className="tracking-[0.4em] text-amber-400">
              SUPPORT US
            </p>

            <h2
              className="mt-4 text-5xl font-bold text-amber-100"
              style={{ fontFamily: "var(--font-cinzel)" }}
            >
              Be A Part Of The Celebration
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-300">
              Every contribution helps us organize Ganesh
              Utsav celebrations, Annadanam, cultural
              programs, decorations, lighting and various
              community activities. Your support enables
              Mushika Union to continue preserving traditions
              and creating meaningful memories for everyone.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <div className="rounded-full border border-amber-400/20 px-5 py-2">
                Decoration
              </div>

              <div className="rounded-full border border-amber-400/20 px-5 py-2">
                Annadanam
              </div>

              <div className="rounded-full border border-amber-400/20 px-5 py-2">
                Cultural Events
              </div>

              <div className="rounded-full border border-amber-400/20 px-5 py-2">
                Lighting
              </div>

            </div>

            <Link
                href="/donate"
                className="
                    inline-block
                    mt-12
                    rounded-2xl
                    bg-amber-500
                    px-8
                    py-4
                    font-semibold
                    text-black
                    transition-all
                    hover:scale-105
                "
                >
                Donate Now
                </Link>

          </div>
        </div>

      </div>
    </section>
  );
}