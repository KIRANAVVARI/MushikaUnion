import Image from "next/image";

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-[#0B1020] py-32 text-white">
      <div className="mx-auto max-w-5xl px-6">

        <div className="text-center">
          <p className="tracking-[0.4em] text-amber-400">
            DONATIONS
          </p>

          <h1
            className="mt-4 text-5xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Support Mushika Union
          </h1>
        </div>

        <div
          className="
            mt-16
            rounded-[32px]
            border
            border-amber-400/20
            bg-white/5
            p-8
            md:p-12
            backdrop-blur-md
          "
        >
          <div className="grid gap-12 lg:grid-cols-2">

            <div>
              <h2 className="text-3xl text-amber-300">
                Scan & Donate
              </h2>

              <p className="mt-6 text-gray-300">
                Your contributions help us organize
                Ganesh Utsav celebrations, Annadanam,
                Cultural Activities, Decorations,
                Lighting and Community Events.
              </p>

              <div className="mt-10 space-y-6">

                <div>
                  <p className="text-amber-400">
                    UPI ID
                  </p>

                  <p className="text-xl">
                    6303281475@ybl
                  </p>
                </div>

                <div>
                  <p className="text-amber-400">
                    Account Name
                  </p>

                  <p className="text-xl">
                    Avvari Kiran Mahesh
                  </p>
                </div>

                <div>
                  <p className="text-amber-400">
                    Bank Account
                  </p>

                  <p className="text-xl">
                    20253751867
                  </p>
                </div>

                <div>
                  <p className="text-amber-400">
                    IFSC Code
                  </p>

                  <p className="text-xl">
                    SBIN0000923
                  </p>
                </div>

              </div>
            </div>

            <div className="flex justify-center">
              <div className="rounded-3xl bg-white p-4">
                <Image
                  src="/gallery/qr-code.jpeg"
                  alt="QR Code"
                  width={350}
                  height={350}
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}