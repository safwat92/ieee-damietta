"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Trophy,
  Calendar,
  Tag,
  Cpu,
  Zap,
  Plug,
  Microchip,
  BatteryCharging,
  Box,
  Activity,
  Factory,
  Wrench,
  Code2,
  Lock,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/app/utils/supabase/client";
import { trackHubs } from "@/app/tracks/data/trackHubs";
import CelebrationParticles from "@/app/components/CelebrationParticles";

export default function ContestRegistrationForm({ isExpired = false }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    track: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAlreadyRegistered, setIsAlreadyRegistered] = useState(false);
  const [ticketData, setTicketData] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Check localStorage on mount to prevent double registration
  useEffect(() => {
    try {
      const stored = localStorage.getItem("ieee_contest_registered_user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && (parsed.email || parsed.fullName)) {
          setTicketData(parsed);
          setIsSubmitted(true);
          setIsAlreadyRegistered(true);
        }
      }
    } catch (err) {
      console.warn("Error reading localStorage:", err);
    }
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Name must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (
      !/^(\+?20|0)?1[0125][0-9]{8}$/.test(formData.phone.replace(/\s+/g, "")) &&
      !/^\+?[0-9]{8,15}$/.test(formData.phone.replace(/\s+/g, ""))
    ) {
      newErrors.phone = "Please enter a valid phone number (e.g. 01012345678)";
    }

    if (!formData.track) {
      newErrors.track = "Please select a contest track";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isExpired) {
      toast.error("Registration is closed. The countdown has ended.");
      return;
    }

    // Check if user is already registered in localStorage
    const stored = localStorage.getItem("ieee_contest_registered_user");
    if (stored) {
      toast.error("You are already registered for this contest.");
      setIsSubmitted(true);
      setIsAlreadyRegistered(true);
      return;
    }

    if (!validate()) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    setIsSubmitting(true);

    try {
      const chosenTrackName = formData.track;

      // 1. Insert into Supabase table: contest-registeration
      const { data, error } = await supabase
        .from("contest-registeration")
        .insert([
          {
            name: formData.fullName.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            track: chosenTrackName,
          },
        ]);

      if (error) {
        console.error("Supabase insert error:", error);
        toast.error(
          error.message || "Failed to save registration in database.",
        );
        setIsSubmitting(false);
        return;
      }

      // Create ticket object
      const generatedTicket = {
        ticketId: `IEEE-CTR-${Math.floor(100000 + Math.random() * 900000)}`,
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        trackName: chosenTrackName,
        registeredAt: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      // 2. Store in localStorage to prevent double registration
      try {
        localStorage.setItem(
          "ieee_contest_registered_user",
          JSON.stringify(generatedTicket),
        );
      } catch (err) {
        console.warn("LocalStorage save error:", err);
      }

      setTicketData(generatedTicket);
      setIsSubmitted(true);
      setIsAlreadyRegistered(true);
      setShowConfetti(true);
      toast.success("🎉 Registration confirmed! Your details have been saved.");
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-3xl px-4 py-8">
      {/* Celebration Confetti */}
      <CelebrationParticles active={showConfetti} duration={5000} />

      {/* Glow background */}
      <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-linear-to-b from-sky-500/10 via-amber-500/5 to-purple-600/10 blur-3xl -z-10" />

      {!isSubmitted ? (
        isExpired ? (
          /* Registration Closed State when timer reaches 0 */
          <div className="relative overflow-hidden rounded-3xl border border-rose-500/30 bg-slate-900/90 p-8 sm:p-12 shadow-2xl shadow-rose-950/40 backdrop-blur-2xl text-center animate-fadeIn">
            {/* Ambient Background Glow */}
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-rose-600/10 blur-3xl -z-10" />

            {/* Lock Icon Badge */}
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-rose-500/30 bg-rose-500/10 text-rose-400 shadow-xl shadow-rose-500/10">
              <Lock className="h-10 w-10" />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-300 mb-4">
              <Clock className="h-3.5 w-3.5" />
              Registration Window Closed
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Registration Is Officially Closed
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-lg mx-auto leading-relaxed">
              The contest countdown has reached zero. New registrations are no longer being accepted for this edition.
            </p>

            {/* Information Cards */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/70 p-6 max-w-lg mx-auto text-left space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-300">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">What Happens Next?</h4>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    Track schedules, team groupings, and briefing sessions will be announced soon. Keep an eye on your email inbox.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-white/5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300">
                  <Trophy className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Already Registered?</h4>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    If you registered earlier, your entry is securely saved in our database and your spot in the arena is confirmed.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Links */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#highlights"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 px-6 py-3 text-sm font-semibold text-white transition-all active:scale-95"
              >
                <span>Explore Tracks & Highlights</span>
              </a>
              <Link
                href="/contest-countdown/teams"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all active:scale-95"
              >
                <span>Team Registration Portal</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-900/85 p-6 sm:p-10 shadow-2xl shadow-slate-950/80 backdrop-blur-2xl">
          {/* Header */}
          <div className="mb-8 text-center space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" />
              Official Registration Form
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Claim Your Spot in the Arena
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-lg mx-auto">
              Fill out your details below to secure your entry. Spots are
              limited per track.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label
                htmlFor="fullName"
                className="flex items-center justify-between text-sm font-semibold text-slate-200"
              >
                <span className="flex items-center gap-2">
                  <User className="h-4 w-4 text-sky-400" />
                  Full Name <span className="text-rose-400">*</span>
                </span>
                {errors.fullName && (
                  <span className="flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3 w-3" />
                    {errors.fullName}
                  </span>
                )}
              </label>
              <div className="relative">
                <input
                  id="fullName"
                  type="text"
                  placeholder="e.g. Ahmed Mahmoud"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 shadow-inner outline-none transition duration-200 focus:ring-2 ${
                    errors.fullName
                      ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                      : "border-white/10 hover:border-white/20 focus:border-sky-400 focus:ring-sky-400/20"
                  }`}
                />
              </div>
            </div>

            {/* Email Address & Phone Number Grid */}
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="flex items-center justify-between text-sm font-semibold text-slate-200"
                >
                  <span className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-sky-400" />
                    Email Address <span className="text-rose-400">*</span>
                  </span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 shadow-inner outline-none transition duration-200 focus:ring-2 ${
                    errors.email
                      ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                      : "border-white/10 hover:border-white/20 focus:border-sky-400 focus:ring-sky-400/20"
                  }`}
                />
                {errors.email && (
                  <p className="flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3 w-3" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="flex items-center justify-between text-sm font-semibold text-slate-200"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-sky-400" />
                    Phone Number <span className="text-rose-400">*</span>
                  </span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="01012345678"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className={`w-full rounded-xl border bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 shadow-inner outline-none transition duration-200 focus:ring-2 ${
                    errors.phone
                      ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                      : "border-white/10 hover:border-white/20 focus:border-sky-400 focus:ring-sky-400/20"
                  }`}
                />
                {errors.phone && (
                  <p className="flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3 w-3" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Track Selection */}
            <div className="space-y-2">
              <label
                htmlFor="track"
                className="flex items-center justify-between text-sm font-semibold text-slate-200"
              >
                <span className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-amber-400" />
                  Enter your Track <span className="text-rose-400">*</span>
                </span>
                {errors.track && (
                  <span className="flex items-center gap-1 text-xs text-rose-400">
                    <AlertCircle className="h-3 w-3" />
                    {errors.track}
                  </span>
                )}
              </label>

              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Microcontrollers"
                  id="track"
                  value={formData.track}
                  onChange={(e) => handleChange("track", e.target.value)}
                  className={`w-full appearance-none rounded-xl border bg-slate-950/80 px-4 py-3.5 pr-10 text-sm text-white shadow-inner outline-none transition duration-200 focus:ring-2 ${
                    errors.track
                      ? "border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20"
                      : "border-white/10 hover:border-white/20 focus:border-amber-400 focus:ring-amber-400/20"
                  }`}
                />
              </div>
            </div>

            {/* Submission Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-linear-to-r from-blue-600 via-sky-500 to-indigo-600 p-4 font-bold text-white shadow-xl shadow-sky-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-sky-500/40 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60 cursor-pointer"
              >
                {/* Highlight shimmer */}
                <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

                {isSubmitting ? (
                  <span className="flex items-center gap-2 text-white">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Registering...
                  </span>
                ) : (
                  <>
                    <span>Submit Registration</span>
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>
                  Direct Supabase database sync • One entry per participant
                </span>
              </div>
            </div>
          </form>
        </div>
        )
      ) : (
        /* Confirmed Ticket Card State */
        <div className="relative overflow-hidden rounded-3xl border border-emerald-500/40 bg-slate-900/90 p-6 sm:p-10 shadow-2xl shadow-emerald-500/10 backdrop-blur-2xl animate-fadeIn">
          {/* Header Banner */}
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 ring-2 ring-emerald-500/40 animate-bounce">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <Lock className="h-3.5 w-3.5" />
              {isAlreadyRegistered
                ? "Already Registered"
                : "Registration Confirmed"}
            </div>
            <h2 className="mt-2 text-3xl font-extrabold text-white">
              {isAlreadyRegistered
                ? "You Have Already Registered!"
                : "You're Officially in the Race!"}
            </h2>
            <p className="mt-1 text-sm text-slate-300 max-w-md">
              {isAlreadyRegistered
                ? `Welcome back, ${ticketData?.fullName || "Participant"}. Your entry has been recorded in the database.`
                : `Congratulations ${ticketData?.fullName}, your spot is confirmed and saved.`}
            </p>
          </div>

          {/* Digital Ticket Representation */}
          <div className="relative mx-auto my-6 max-w-lg rounded-2xl border border-white/15 bg-slate-950/90 p-6 shadow-2xl">
            {/* Cutout circles on sides for ticket aesthetic */}
            <div className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-slate-900 border-r border-white/20" />
            <div className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-slate-900 border-l border-white/20" />

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  IEEE Damietta Contest Pass
                </span>
                <p className="text-lg font-bold text-white tracking-wide">
                  {ticketData?.ticketId || "IEEE-CTR-ACTIVE"}
                </p>
              </div>
              <div className="rounded-lg bg-sky-500/20 px-2.5 py-1 text-xs font-bold text-sky-300">
                {ticketData?.society || "IEEE Track"}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 text-xs">
              <div>
                <span className="text-slate-400 uppercase tracking-wider">
                  Participant
                </span>
                <p className="font-semibold text-white text-sm truncate">
                  {ticketData?.fullName}
                </p>
              </div>
              <div>
                <span className="text-slate-400 uppercase tracking-wider">
                  Selected Track
                </span>
                <p className="font-semibold text-amber-300 text-sm truncate">
                  {ticketData?.trackName}
                </p>
              </div>
              <div>
                <span className="text-slate-400 uppercase tracking-wider">
                  Contact Email
                </span>
                <p className="font-medium text-slate-200 truncate">
                  {ticketData?.email}
                </p>
              </div>
              <div>
                <span className="text-slate-400 uppercase tracking-wider">
                  Phone
                </span>
                <p className="font-medium text-slate-200 truncate">
                  {ticketData?.phone}
                </p>
              </div>
              <div>
                <span className="text-slate-400 uppercase tracking-wider">
                  Status
                </span>
                <p className="font-semibold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Confirmed
                </p>
              </div>
              <div>
                <span className="text-slate-400 uppercase tracking-wider">
                  Registration Date
                </span>
                <p className="font-medium text-slate-300">
                  {ticketData?.registeredAt || "Verified"}
                </p>
              </div>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href="#highlights"
              className="w-full sm:w-auto text-center rounded-xl bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-500 active:scale-95"
            >
              Explore Contest Perks & Roadmap
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
