export default function CommunitySection() {
  return (
    <section className="bg-[#0B1020] py-32 text-white">
      <div className="mx-auto max-w-7xl px-6 text-center">

        <p className="tracking-[0.4em] text-amber-400">
          OUR COMMUNITY
        </p>

        <h2
          className="mt-4 text-5xl font-bold text-amber-100"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Mushika Union Family
        </h2>

        <p className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-gray-300">
          What began as a small gathering of residents
          has grown into a cherished tradition that brings
          together families, friends and well-wishers every
          year. United by devotion and community spirit,
          Mushika Union continues to celebrate Lord Ganesha
          while creating memories that connect generations.
        </p>

        <div className="mt-16 overflow-hidden rounded-[40px] border border-amber-400/20">
          <img
            src="/gallery/committe.jpeg"
            alt="Mushika Union Family"
            className="w-full object-cover"
          />
        </div>

        <div className="mt-10 flex justify-center gap-10 text-center">

          <div>
            <h3 className="text-4xl font-bold text-amber-400">
              50+
            </h3>
            <p className="text-gray-400">
              Families
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-amber-400">
              20+
            </h3>
            <p className="text-gray-400">
              Years
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-amber-400">
              ∞
            </h3>
            <p className="text-gray-400">
              Memories
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}