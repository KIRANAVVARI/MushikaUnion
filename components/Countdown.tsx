"use client";

import { useEffect, useState } from "react";

export default function Countdown() {
  const targetDate = new Date("2027-09-01T00:00:00");

  const calculateTimeLeft = () => {
    const difference =
      targetDate.getTime() - new Date().getTime();

    return {
      days:
        difference > 0
          ? Math.floor(difference / (1000 * 60 * 60 * 24))
          : 0,

      hours:
        difference > 0
          ? Math.floor((difference / (1000 * 60 * 60)) % 24)
          : 0,

      minutes:
        difference > 0
          ? Math.floor((difference / 1000 / 60) % 60)
          : 0,

      seconds:
        difference > 0
          ? Math.floor((difference / 1000) % 60)
          : 0,
    };
  };

  const [timeLeft, setTimeLeft] = useState({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
});

  useEffect(() => {
  setTimeLeft(calculateTimeLeft());

  const timer = setInterval(() => {
    setTimeLeft(calculateTimeLeft());
  }, 1000);

  return () => clearInterval(timer);
}, []);

  return (
    <section className="bg-[#0B1020] py-16 md:py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="tracking-[0.4em] text-amber-400">
            FESTIVAL COUNTDOWN
          </p>

          <h2
            className="mt-4 text-3xl md:text-5xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Ganesh Chaturthi 2027
          </h2>

          <p className="mt-4 text-gray-400">
            The celebrations begin in...
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 md:gap-6 md:grid-cols-4">

          {/* Days */}
          <div
            className="
              rounded-3xl
              border border-amber-400/20
              bg-gradient-to-b
              from-white/10
              to-white/5
              p-5 md:p-8
              text-center
              backdrop-blur-lg
              shadow-[0_0_40px_rgba(245,158,11,0.08)]
              transition-all
              duration-300
              hover:-translate-y-2
              hover:border-amber-400/40
            "
          >
            <div
              className="
                text-4xl md:text-6xl
                font-bold
                bg-gradient-to-b
                from-yellow-200
                via-amber-300
                to-amber-500
                bg-clip-text
                text-transparent
              "
            >
              {<span className="whitespace-nowrap">
  {timeLeft.days}
</span>}
            </div>

            <p className="mt-3 tracking-[0.1em] md:tracking-[0.2em] text-gray-300">
              DAYS
            </p>
          </div>

          {/* Hours */}
          <div
            className="
              rounded-3xl
              border border-amber-400/20
              bg-gradient-to-b
              from-white/10
              to-white/5
              p-5 md:p-8
              text-center
              backdrop-blur-lg
              shadow-[0_0_40px_rgba(245,158,11,0.08)]
              transition-all
              duration-300
              hover:-translate-y-2
              hover:border-amber-400/40
            "
          >
            <div
              className="
                text-4xl md:text-6xl
                font-bold
                bg-gradient-to-b
                from-yellow-200
                via-amber-300
                to-amber-500
                bg-clip-text
                text-transparent
              "
            >
              {<span className="whitespace-nowrap">
  {timeLeft.hours}
</span>}
            </div>

            <p className="mt-3 tracking-[0.1em] md:tracking-[0.2em] text-gray-300">
              HOURS
            </p>
          </div>

          {/* Minutes */}
          <div
            className="
              rounded-3xl
              border border-amber-400/20
              bg-gradient-to-b
              from-white/10
              to-white/5
              p-5 md:p-8
              text-center
              backdrop-blur-lg
              shadow-[0_0_40px_rgba(245,158,11,0.08)]
              transition-all
              duration-300
              hover:-translate-y-2
              hover:border-amber-400/40
            "
          >
            <div
              className="
                text-4xl md:text-6xl
                font-bold
                bg-gradient-to-b
                from-yellow-200
                via-amber-300
                to-amber-500
                bg-clip-text
                text-transparent
              "
            >
              {<span className="whitespace-nowrap">
  {timeLeft.minutes}
</span>}
            </div>

            <p className="mt-3 tracking-[0.1em] md:tracking-[0.2em] text-gray-300">
              MINUTES
            </p>
          </div>

          {/* Seconds */}
          <div
            className="
              rounded-3xl
              border border-amber-400/20
              bg-gradient-to-b
              from-white/10
              to-white/5
              p-5 md:p-8
              text-center
              backdrop-blur-lg
              shadow-[0_0_40px_rgba(245,158,11,0.08)]
              transition-all
              duration-300
              hover:-translate-y-2
              hover:border-amber-400/40
            "
          >
            <div
              className="
                text-4xl md:text-6xl
                font-bold
                bg-gradient-to-b
                from-yellow-200
                via-amber-300
                to-amber-500
                bg-clip-text
                text-transparent
              "
            >
              {<span className="whitespace-nowrap">
  {timeLeft.seconds}
</span>}
            </div>

            <p className="mt-3 tracking-[0.1em] md:tracking-[0.2em] text-gray-300">
              SECONDS
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}