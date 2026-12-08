"use client";

import { motion } from "framer-motion";
import { activities } from "@/data/activities";

export default function FestivalActivities() {
  return (
    <section className="bg-[#0B1020] py-32 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-24 text-center">
          <p className="tracking-[0.4em] text-amber-400">
            OUR CELEBRATIONS
          </p>

          <h2
            className="mt-4 text-5xl md:text-6xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Celebrations & Rituals
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-400">
            Every year Mushika Union brings together residents,
            families and devotees through a series of sacred
            rituals, community gatherings and cultural events
            that make Ganesh Utsav a truly memorable experience.
          </p>
        </div>

        {activities.map((activity, index) => (
          <motion.div
            key={activity.title}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`
              mb-32
              grid
              items-center
              gap-12
              lg:grid-cols-2
              ${
                index % 2 === 1
                  ? "lg:[&>*:first-child]:order-2"
                  : ""
              }
            `}
          >
            <div className="overflow-hidden rounded-[32px]">
              <img
                src={activity.image}
                alt={activity.title}
                className="
                  h-[450px]
                  w-full
                  object-cover
                  transition-all
                  duration-700
                  hover:scale-105
                "
              />
            </div>

            <div>
              <div className="mb-4 h-1 w-20 rounded bg-amber-400"></div>

              <h3
                className="text-4xl font-bold text-amber-300"
                style={{
                  fontFamily: "var(--font-cinzel)",
                }}
              >
                {activity.title}
              </h3>

              <p className="mt-8 text-lg leading-9 text-gray-300">
                {activity.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}