"use client";

import React, { useState, useEffect, useCallback } from "react";
import CountdownTimer from "./CountdownTimer";
import ContestRegistrationForm from "./ContestRegistrationForm";
import ContestHighlights from "./ContestHighlights";
import {
  Trophy,
  Sparkles,
  Flame,
  ArrowDown,
  Rocket,
  Shield,
  Zap,
  Lock,
} from "lucide-react";

// Official contest registration deadline
const CONTEST_TARGET_DATE = new Date(2026, 8, 3);

export default function ContestCountdownClient() {
  const [isExpired, setIsExpired] = useState(false);

  const handleExpire = useCallback((expired) => {
    setIsExpired(expired);
  }, []);

  // Check immediately on mount in case deadline is already reached
  useEffect(() => {
    if (new Date().getTime() >= CONTEST_TARGET_DATE.getTime()) {
      setIsExpired(true);
    }
  }, []);

  const scrollToForm = () => {
    const el = document.getElementById("register-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white">
      {/* Background Animated Atmosphere & Neon Orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px] animate-pulse" />
        <div className="absolute right-0 top-40 h-[450px] w-[450px] rounded-full bg-amber-500/15 blur-[140px]" />
        <div className="absolute left-1/3 top-[800px] h-[500px] w-[500px] rounded-full bg-purple-600/15 blur-[150px]" />
        <div className="absolute right-10 bottom-40 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]" />
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <main className="relative z-10 pt-8 pb-20">
        {/* Hero Section */}
        <section className="mx-auto max-w-5xl px-4 text-center">
          {/* Top Announcement Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-sky-300 shadow-lg backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>IEEE Damietta Student Branch Presents</span>
            <span className="hidden sm:inline-block rounded-full bg-sky-400/20 px-2 py-0.5 text-[10px] font-bold text-sky-200">
              2026 EDITION
            </span>
          </div>

          {/* Main Hero Heading */}
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            <span className="block text-white drop-shadow-md">
              The Grand Contest
            </span>
            <span className="mt-1 block bg-linear-to-r from-amber-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
              Revive Hackathon
            </span>
          </h1>

          {/* Subtitle description */}
          <p className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg md:text-xl leading-relaxed">
            Step into the arena. Test your skills across robotics, embedded
            hardware, simulation, power systems, and competitive programming
            against the brightest minds.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {isExpired ? (
              <div className="flex items-center gap-2 rounded-2xl border border-rose-500/40 bg-rose-950/50 px-7 py-3.5 text-base font-bold text-rose-300 shadow-xl backdrop-blur-md">
                <Lock className="h-5 w-5 text-rose-400" />
                <span>Registration Closed</span>
              </div>
            ) : (
              <button
                onClick={scrollToForm}
                className="flex items-center gap-2 rounded-2xl bg-linear-to-r from-amber-400 to-amber-500 px-7 py-3.5 text-base font-bold text-slate-950 shadow-xl shadow-amber-500/25 transition-all duration-300 hover:scale-105 hover:bg-amber-300 active:scale-95 cursor-pointer"
              >
                <Rocket className="h-5 w-5" />
                <span>Register for Contest</span>
              </button>
            )}

            <a
              href="#highlights"
              className="flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/60 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10 active:scale-95"
            >
              <span>Explore Tracks & Prizes</span>
              <ArrowDown className="h-4 w-4 text-slate-400" />
            </a>
          </div>
        </section>

        {/* Countdown Section */}
        <section className="mt-16 sm:mt-20">
          <CountdownTimer
            targetDate={CONTEST_TARGET_DATE}
            onExpire={handleExpire}
          />
        </section>

        {/* Registration Form Section */}
        <section id="register-form" className="mt-16 sm:mt-24 scroll-mt-24">
          <ContestRegistrationForm isExpired={isExpired} />
        </section>

        {/* Highlights, Perks & Roadmap */}
        <section className="mt-12 sm:mt-16">
          <ContestHighlights />
        </section>
      </main>
    </div>
  );
}
