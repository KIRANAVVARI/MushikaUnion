import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-amber-500/10 bg-[#050814] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand */}

          <div>
            <div className="flex items-center gap-4">

              <Image
                src="/logo.png"
                alt="Mushika Union"
                width={60}
                height={60}
              />

              <div>
                <h3
                  className="text-2xl font-bold text-amber-300"
                  style={{
                    fontFamily: "var(--font-cinzel)",
                  }}
                >
                  Mushika Union
                </h3>

                <p className="text-sm text-gray-400">
                  GVP Colony, Tadipatri
                </p>
              </div>

            </div>

            <p className="mt-5 leading-7 text-gray-400">
              Preserving traditions, celebrating devotion,
              and bringing our community together through
              Ganesh Utsav year after year.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h4 className="mb-6 text-xl text-amber-300">
              Quick Links
            </h4>

            <div className="space-y-3 text-gray-400">
              <p>Home</p>
              <p>Celebrations</p>
              <p>Gallery</p>
              <p>Committee</p>
              <p>Donate</p>
            </div>
          </div>

          {/* Contact */}

          <div>
            <h4 className="mb-6 text-xl text-amber-300">
              Contact
            </h4>

            <div className="space-y-3 text-gray-400">
              <p>GVP Colony</p>
              <p>Tadipatri</p>
              <p>Andhra Pradesh</p>

              <p className="mt-6 text-white">
                mushikaunion@gmail.com
              </p>
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          © Mushika Union. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}