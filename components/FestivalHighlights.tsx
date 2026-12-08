"use client";

import { motion } from "framer-motion";

const activities = [
  {
    icon: "KP",
    title: "Karra Pooja",
    description:
      "The ceremonial beginning of our Ganesh Utsav preparations. Residents and committee members come together to seek divine blessings before commencing all festival arrangements, symbolizing unity, devotion, and collective participation.",
  },
  {
    icon: "AG",
    title: "Aagaman",
    description:
      "A joyous welcome procession marking the arrival of Lord Ganesha into GVP Colony. Filled with devotional chants, music, decorations and enthusiasm, this event officially marks the beginning of the celebrations.",
  },
  {
    icon: "PP",
    title: "Pratista Pooja",
    description:
      "The sacred installation ceremony of Lord Ganesha. Traditional rituals, Vedic chanting and pooja procedures are performed to invoke the divine presence and blessings of Ganapathi Bappa.",
  },
  {
    icon: "AN",
    title: "Annadanam",
    description:
      "One of our most cherished traditions, where devotees and community members are served meals with love and devotion, reflecting the values of sharing, service and togetherness.",
  },
  {
    icon: "LV",
    title: "Laddu Velam Pata",
    description:
      "A much-awaited annual event where devotees enthusiastically participate in the auction of the blessed Mahaprasadam Laddu, seeking prosperity, happiness and divine blessings.",
  },
  {
    icon: "LL",
    title: "Laddu Lottery",
    description:
      "A special celebration that gives every devotee the opportunity to receive the blessings associated with the sacred laddu through a joyful and transparent lottery event.",
  },
  {
    icon: "MV",
    title: "Maha Visarjan",
    description:
      "The grand concluding procession of Ganesh Utsav. Devotees gather in large numbers to bid farewell to Lord Ganesha with gratitude, devotion and prayers for his return in the coming year.",
  },
];

export default function FestivalHighlights() {
  return (
    <section className="bg-[#111827] py-28 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <p className="tracking-[0.4em] text-amber-400">
            OUR CELEBRATIONS
          </p>

          <h2
            className="mt-4 text-5xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Celebrations & Rituals
          </h2>

          <p className="mt-4 text-gray-400">
            Traditions that bring our community together every year
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {activities.map((activity, index) => (
            <motion.div
              key={activity.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="
                rounded-3xl
                border border-amber-400/20
                bg-white/5
                p-8
                backdrop-blur-md
                hover:border-amber-400/50
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >

              <div
                className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-amber-300
                    to-amber-600
                    text-lg
                    font-bold
                    text-black
                    shadow-[0_0_30px_rgba(245,158,11,0.3)]
                "
                >
                {activity.icon}
                </div>

              <h3 className="mt-6 text-2xl font-semibold text-amber-300">
                {activity.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-300">
                {activity.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}