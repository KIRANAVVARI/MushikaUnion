import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-amber-500/10 bg-[#050814] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Brand Section */}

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
            <h4 className="mb-6 text-xl font-semibold text-amber-300">
              Quick Links
            </h4>

            <div className="space-y-3">

              <Link
                href="/"
                className="block text-gray-400 transition hover:text-amber-300"
              >
                Home
              </Link>

              <Link
                href="/memories"
                className="block text-gray-400 transition hover:text-amber-300"
              >
                Memories
              </Link>

              <Link
                href="/donate"
                className="block text-gray-400 transition hover:text-amber-300"
              >
                Donate
              </Link>
              <Link
                href="/donation-status"
                className="block text-gray-400 transition hover:text-amber-300"
              >
                Track Donation
              </Link>

            </div>
          </div>

          {/* Contact */}

          <div>
            <h4 className="mb-6 text-xl font-semibold text-amber-300">
              Contact Us
            </h4>

            <div className="space-y-5">

              <div>
                <p className="mb-1 font-medium text-white">
                  Address
                </p>

                <a
                  href="https://www.google.co.in/maps/@14.9041141,78.016254,18.5z?entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-7 text-gray-400 transition hover:text-amber-300"
                >
                  Click here to reach us using Google Maps
                  <br />
                  Mushika Union
                  <br />
                  GVP Colony
                  <br />
                  Tadipatri
                  <br />
                  Anantapur District
                  <br />
                  Andhra Pradesh - 515411
                </a>
              </div>

              <div>
                <p className="mb-1 font-medium text-white">
                  Contact Person
                </p>

                <p className="text-gray-400">
                  Kiran Mahesh Avvari
                </p>
              </div>

              <div>
                <p className="mb-1 font-medium text-white">
                  Mobile
                </p>

                <a
                  href="tel:+916303281475"
                  className="text-gray-400 transition hover:text-amber-300"
                >
                  +91 6303281475
                </a>
              </div>

              <div>
                <p className="mb-1 font-medium text-white">
                  Email
                </p>

                <a
                  href="mailto:mushikauniontadipatri@gmail.com"
                  className="break-all text-gray-400 transition hover:text-amber-300"
                >
                  mushikauniontadipatri@gmail.com
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Section */}

        <div className="mt-12 border-t border-white/10 pt-8 text-center">

          <p className="text-sm text-gray-500">
            © Mushika Union, GVP Colony, Tadipatri.
            All Rights Reserved.
          </p>

          <p className="mt-3 text-xs text-gray-600">
            Ganesh Utsav • Faith • Unity • Tradition
          </p>

        </div>

      </div>
    </footer>
  );
}