"use client";

import React, { useState, useEffect, useRef } from "react";
import { Clock, Flame, Sparkles, Timer, Lock } from "lucide-react";

export default function CountdownTimer({ targetDate, onExpire }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalHours: 0,
    isExpired: false,
  });
  const [isMounted, setIsMounted] = useState(false);

  // Store onExpire in a ref to avoid unnecessary re-triggers of the interval effect
  const onExpireRef = useRef(onExpire);
  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    setIsMounted(true);

    // Default target date: 4 days and 18 hours from now if not provided
    const target = targetDate
      ? new Date(targetDate).getTime()
      : new Date().getTime() + (0 * 24 + 18) * 60 * 60 * 1000;

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          totalHours: 0,
          isExpired: true,
        });
        if (onExpireRef.current) {
          onExpireRef.current(true);
        }
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      const totalHours = Math.floor(difference / (1000 * 60 * 60));

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        totalHours,
        isExpired: false,
      });
      if (onExpireRef.current) {
        onExpireRef.current(false);
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const timeBlocks = [
    {
      label: "Days",
      value: isMounted ? String(timeLeft.days).padStart(2, "0") : "00",
      accent: timeLeft.isExpired ? "from-slate-400 to-slate-600" : "from-sky-400 to-blue-600",
      border: timeLeft.isExpired ? "border-slate-800" : "border-sky-500/30",
      glow: timeLeft.isExpired ? "shadow-none" : "shadow-sky-500/20",
      badge: "DAYS",
    },
    {
      label: "Hours",
      value: isMounted ? String(timeLeft.hours).padStart(2, "0") : "00",
      accent: timeLeft.isExpired ? "from-slate-400 to-slate-600" : "from-amber-300 to-orange-500",
      border: timeLeft.isExpired ? "border-slate-800" : "border-amber-500/30",
      glow: timeLeft.isExpired ? "shadow-none" : "shadow-amber-500/20",
      badge: "HOURS",
    },
    {
      label: "Minutes",
      value: isMounted ? String(timeLeft.minutes).padStart(2, "0") : "00",
      accent: timeLeft.isExpired ? "from-slate-400 to-slate-600" : "from-emerald-300 to-teal-500",
      border: timeLeft.isExpired ? "border-slate-800" : "border-emerald-500/30",
      glow: timeLeft.isExpired ? "shadow-none" : "shadow-emerald-500/20",
      badge: "MIN",
    },
    {
      label: "Seconds",
      value: isMounted ? String(timeLeft.seconds).padStart(2, "0") : "00",
      accent: timeLeft.isExpired ? "from-slate-400 to-slate-600" : "from-pink-400 to-rose-500",
      border: timeLeft.isExpired ? "border-slate-800" : "border-pink-500/30",
      glow: timeLeft.isExpired ? "shadow-none" : "shadow-pink-500/20",
      badge: "SEC",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-4xl px-4">
      {/* Glow highlight behind countdown */}
      <div
        className={`pointer-events-none absolute -inset-4 rounded-3xl blur-2xl -z-10 transition-all duration-700 ${
          timeLeft.isExpired
            ? "bg-linear-to-r from-rose-600/10 via-red-500/5 to-rose-600/10"
            : "bg-linear-to-r from-blue-600/15 via-amber-500/10 to-pink-600/15"
        }`}
      />

      {/* Top status indicator pill */}
      <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
        {timeLeft.isExpired ? (
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/40 bg-rose-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-300 shadow-inner backdrop-blur-md animate-fadeIn">
            <span className="relative flex h-2.5 w-2.5">
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
            </span>
            <Lock className="h-3.5 w-3.5 text-rose-400" />
            Registration Window Closed
          </div>
        ) : (
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 shadow-inner backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
            </span>
            <Flame className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            Registration Window Closing Soon
          </div>
        )}

        {isMounted && (
          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md ${
              timeLeft.isExpired
                ? "border-rose-500/25 bg-slate-900/60 text-rose-300"
                : "border-white/10 bg-slate-900/60 text-slate-300"
            }`}
          >
            {timeLeft.isExpired ? (
              <>
                <Clock className="h-3.5 w-3.5 text-rose-400" />
                <span>Timer Reached 0 • Registration Ended</span>
              </>
            ) : (
              <>
                <Timer className="h-3.5 w-3.5 text-sky-400" />
                <span>
                  <strong className="text-white font-bold">{timeLeft.totalHours}</strong> Total Hours Remaining
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Countdown Digits Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 md:gap-6">
        {timeBlocks.map((block) => (
          <div
            key={block.label}
            className={`group relative flex flex-col items-center justify-center rounded-2xl md:rounded-3xl border ${
              block.border
            } ${
              timeLeft.isExpired
                ? "bg-slate-900/40 opacity-75"
                : "bg-slate-900/80 hover:bg-slate-850/90 hover:scale-[1.03]"
            } p-4 md:p-6 shadow-xl ${block.glow} backdrop-blur-xl transition-all duration-300`}
          >
            {/* Top subtle highlight shimmer */}
            <div className="absolute inset-x-4 top-0 h-[1px] bg-linear-to-r from-transparent via-white/30 to-transparent" />

            {/* Corner Decorative Accent */}
            <div className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-white/20 group-hover:bg-white/50 transition-colors" />

            {/* Digit Value */}
            <div className="relative flex items-center justify-center">
              <span
                className={`bg-linear-to-b ${block.accent} bg-clip-text font-mono text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-transparent drop-shadow-sm`}
              >
                {block.value}
              </span>
            </div>

            {/* Label */}
            <div className="mt-2 flex items-center gap-1">
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-400 group-hover:text-slate-200 transition-colors">
                {block.label}
              </span>
            </div>

            {/* Bottom mini pill */}
            <div className="mt-2 hidden sm:block">
              <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-medium tracking-wider text-slate-400">
                {block.badge}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

