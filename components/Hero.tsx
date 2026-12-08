export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 text-white">
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="text-6xl font-bold mb-6">
          🙏 Mushika Union 🙏
        </h1>

        <p className="text-2xl mb-4">
          GVP Colony, Tadipatri
        </p>

        <p className="max-w-3xl mx-auto text-lg">
          Celebrating Lord Ganesha with devotion, unity,
          tradition, and community spirit. Preserving memories
          and bringing families together year after year.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button className="bg-white text-orange-600 font-semibold px-6 py-3 rounded-lg">
            View Memories
          </button>

          <button className="bg-orange-700 px-6 py-3 rounded-lg">
            Donate
          </button>
        </div>
      </div>
    </section>
  );
}