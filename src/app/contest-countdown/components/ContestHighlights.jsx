"use client";

import React from "react";
import Link from "next/link";
import {
  Trophy,
  Award,
  Zap,
  Users2,
  CheckCircle,
  Sparkles,
  Cpu,
  Flame,
  ArrowUpRight,
  Shield,
  Lightbulb,
  Target,
} from "lucide-react";
import { trackHubs } from "@/app/tracks/data/trackHubs";

const PERKS = [
  {
    icon: Trophy,
    title: "Prestigious Awards & Prizes",
    description:
      "Compete for grand cash prizes, specialized tech hardware kits, and exclusive IEEE recognition trophies.",
    accent: "from-amber-500/20 to-orange-500/20",
    border: "border-amber-400/30",
    iconColor: "text-amber-400",
  },
  {
    icon: Zap,
    title: "Live Mentorship & Workshops",
    description:
      "Work directly alongside industry engineers, track heads, and technical leads throughout the challenge.",
    accent: "from-sky-500/20 to-blue-500/20",
    border: "border-sky-400/30",
    iconColor: "text-sky-400",
  },
  {
    icon: Award,
    title: "Verified IEEE Certificate",
    description:
      "All active participants receive official, internationally accredited certificates from IEEE Damietta Branch.",
    accent: "from-emerald-500/20 to-teal-500/20",
    border: "border-emerald-400/30",
    iconColor: "text-emerald-400",
  },
  {
    icon: Target,
    title: "Real-World Engineering Challenges",
    description:
      "Tackle practical industrial problems across robotics, mechanical simulation, power systems, and coding.",
    accent: "from-purple-500/20 to-pink-500/20",
    border: "border-purple-400/30",
    iconColor: "text-purple-400",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Register Early",
    description:
      "Choose your preferred track and submit your registration before the countdown timer expires.",
  },
  {
    step: "02",
    title: "Receive The Challenge",
    description:
      "Get access to the official contest brief, datasets, and problem requirements at kickoff.",
  },
  {
    step: "03",
    title: "Build & Iterate",
    description:
      "Develop your prototype or algorithms with real-time mentorship support from our track leaders.",
  },
  {
    step: "04",
    title: "Pitch & Win",
    description:
      "Present your project in front of expert judges at the IEEE Grand Finale and claim your awards.",
  },
];

export default function ContestHighlights() {
  return (
    <div id="highlights" className="space-y-20 py-12">
      {/* Section 1: Perks & Rewards */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            Why You Should Compete
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Level Up Your Engineering Legacy
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Participating in the IEEE Damietta Grand Contest elevates your skills,
            portfolio, and career prospects.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((perk, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-3xl border ${perk.border} bg-slate-900/80 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-slate-850`}
            >
              <div
                className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${perk.accent} ${perk.iconColor} ring-1 ring-white/10 group-hover:scale-110 transition-transform`}
              >
                <perk.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">
                {perk.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {perk.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Participating Societies & Tracks Preview */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Cpu className="h-3.5 w-3.5 text-sky-400" />
            Multi-Disciplinary Arenas
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Explore The Competitive Fields
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Choose your specialty among IEEE Damietta’s flagship societies.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {Object.entries(trackHubs).map(([key, hub]) => (
            <div
              key={key}
              className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-slate-900/75 p-6 shadow-xl backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-slate-850"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white">
                    {hub.name}
                  </span>
                  <Link
                    href={`/tracks/${key}`}
                    className="flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    View Track <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {hub.fullName}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {hub.description}
                </p>

                <div className="space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Featured Workshops / Challenges
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {hub.workshops.map((w) => (
                      <span
                        key={w.slug}
                        className="rounded-lg border border-white/5 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-300"
                      >
                        {w.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                <span>Led by {hub.leadership.head.name}</span>
                <span className="text-emerald-400 font-medium">● Open For Registration</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Contest Roadmap */}
      <div className="mx-auto max-w-5xl px-4">
        <div className="rounded-3xl border border-white/10 bg-linear-to-b from-slate-900/90 to-slate-950/90 p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
          <div className="mb-10 text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Contest Journey & Roadmap
            </h3>
            <p className="text-sm text-slate-400">
              Four simple steps from registration to crowning the champions
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, idx) => (
              <div key={idx} className="relative space-y-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 font-mono text-sm font-bold text-sky-300 ring-1 ring-sky-400/30">
                    {s.step}
                  </span>
                  <div className="hidden lg:block h-[1px] flex-1 bg-linear-to-r from-sky-500/40 to-transparent" />
                </div>
                <h4 className="text-base font-bold text-white">{s.title}</h4>
                <p className="text-xs leading-relaxed text-slate-400">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

