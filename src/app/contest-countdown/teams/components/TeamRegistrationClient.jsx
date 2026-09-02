"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users,
  UserCheck,
  Crown,
  Mail,
  Sparkles,
  ShieldAlert,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Trophy,
  Loader2,
  RefreshCw,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import CelebrationParticles from "@/app/components/CelebrationParticles";
import { supabase } from "@/app/utils/supabase/client";

export default function TeamRegistrationClient() {
  const [formData, setFormData] = useState({
    leader: "",
    member1: "",
    member2: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [teamData, setTeamData] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [autoDetectedLeader, setAutoDetectedLeader] = useState(false);

  // Load registered user or existing team from localStorage on mount
  useEffect(() => {
    try {
      // 1. Check if a team is already stored
      const storedTeam = localStorage.getItem("ieee_contest_team_registered");
      if (storedTeam) {
        const parsedTeam = JSON.parse(storedTeam);
        if (parsedTeam?.leader) {
          setTeamData(parsedTeam);
          setIsSubmitted(true);
          return;
        }
      }

      // 2. Check if individual registration email exists to help the user
      const storedIndividual = localStorage.getItem(
        "ieee_contest_registered_user",
      );
      if (storedIndividual) {
        const parsed = JSON.parse(storedIndividual);
        if (parsed?.email) {
          setFormData((prev) => ({ ...prev, leader: parsed.email }));
          setAutoDetectedLeader(true);
        }
      }
    } catch (err) {
      console.warn("Error checking localStorage:", err);
    }
  }, []);

  // Real-time error clearing
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.teammates) {
      setErrors((prev) => {
        const newErr = { ...prev };
        delete newErr[field];
        delete newErr.teammates;
        return newErr;
      });
    }
  };

  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

  const validate = () => {
    const newErrors = {};

    const leader = formData.leader.trim();
    const member1 = formData.member1.trim();
    const member2 = formData.member2.trim();

    // 1. Leader Email Validation
    if (!leader) {
      newErrors.leader = "Team leader email is required";
    } else if (!emailRegex.test(leader)) {
      newErrors.leader = "Please enter a valid email address";
    }

    // 2. Must add AT LEAST ONE teammate
    if (!member1 && !member2) {
      newErrors.teammates = "You must add at least one teammate to your team";
      newErrors.member1 = "At least one teammate email is required";
    }

    // 3. Member 1 Email Validation
    if (member1) {
      if (!emailRegex.test(member1)) {
        newErrors.member1 = "Please enter a valid email address";
      } else if (leader && member1.toLowerCase() === leader.toLowerCase()) {
        newErrors.member1 =
          "Teammate cannot have the same email as the team leader";
      }
    }

    // 4. Member 2 Email Validation (Optional)
    if (member2) {
      if (!emailRegex.test(member2)) {
        newErrors.member2 = "Please enter a valid email address";
      } else if (leader && member2.toLowerCase() === leader.toLowerCase()) {
        newErrors.member2 =
          "Teammate cannot have the same email as the team leader";
      } else if (member1 && member2.toLowerCase() === member1.toLowerCase()) {
        newErrors.member2 =
          "Teammate 2 cannot have the same email as Teammate 1";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please resolve the validation errors before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await supabase
        .from("contest-teams")
        .insert({ ...formData, member2: formData.member2 || null });

      console.log({ ...formData, member2: formData.member2 || null });

      if (error) {
        console.error("Supabase insert error:", error);
        toast.error(
          error.message || "Failed to save team in database.",
        );
        setIsSubmitting(false);
        return;
      }


      const generatedTeam = {
        teamId: `IEEE-TEAM-${Math.floor(100000 + Math.random() * 900000)}`,
        leader: formData.leader.trim().toLowerCase(),
        member1: formData.member1.trim().toLowerCase(),
        member2: formData.member2.trim().toLowerCase() || null,
        membersCount: formData.member2.trim() ? 3 : 2,
        registeredAt: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      try {
        localStorage.setItem(
          "ieee_contest_team_registered",
          JSON.stringify(generatedTeam)
        );
      } catch (err) {
        console.warn("LocalStorage save error:", err);
      }

      setTeamData(generatedTeam);
      setIsSubmitting(false);
      setIsSubmitted(true);
      setShowConfetti(true);
      toast.success("🎉 Team registered successfully! Good luck in the arena.");


      console.log(data);
    } catch (err) {
      console.log(err);
      return;
    }
  };

  // Calculate current squad size
  const member1Filled = Boolean(formData.member1.trim());
  const member2Filled = Boolean(formData.member2.trim());
  const totalEnteredCount =
    1 + (member1Filled ? 1 : 0) + (member2Filled ? 1 : 0);

  return (
    <div className="relative min-h-[calc(100vh-140px)] overflow-hidden text-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Celebration Confetti */}
      <CelebrationParticles active={showConfetti} duration={5000} />

      {/* Atmospheric Background Lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-20 top-20 h-96 w-96 rounded-full bg-sky-600/20 blur-[130px] animate-pulse" />
        <div className="absolute right-10 top-40 h-[420px] w-[420px] rounded-full bg-amber-500/15 blur-[140px]" />
        <div className="absolute left-1/3 bottom-20 h-96 w-96 rounded-full bg-indigo-600/15 blur-[130px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="mx-auto max-w-3xl">
        {!isSubmitted ? (
          /* Form Card */
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 p-6 sm:p-10 shadow-2xl shadow-slate-950/80 backdrop-blur-2xl">
            {/* Header */}
            <div className="mb-8 text-center space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                <Users className="h-4 w-4 text-amber-400" />
                Team Registration
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Form Your Contest Squad
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
                As the team leader, enter the email address you used during{" "}
                <Link
                  href="/contest-countdown"
                  className="text-sky-400 hover:underline font-semibold"
                >
                  individual contest registration
                </Link>
                , and add your teammates. You must add at least one teammate.
              </p>
              Team Capacity
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Section: Leader Email */}
              <div className="space-y-2 rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="leader"
                    className="flex items-center gap-2 text-sm font-bold text-amber-300"
                  >
                    <Crown className="h-4 w-4 text-amber-400" />
                    <span>Team Leader Email</span>
                    <span className="text-xs text-rose-400">*</span>
                  </label>
                </div>

                <p className="text-xs text-slate-400">
                  Must be the same email you registered with in the individual
                  contest form.
                </p>

                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="leader"
                    type="email"
                    required
                    placeholder="leader@example.com"
                    value={formData.leader}
                    onChange={(e) =>
                      handleInputChange("leader", e.target.value)
                    }
                    className={`w-full rounded-xl border pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:outline-hidden focus:ring-2 ${
                      errors.leader
                        ? "border-rose-500/80 bg-rose-950/20 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-white/15 bg-slate-950/80 focus:border-amber-400 focus:ring-amber-400/20"
                    }`}
                  />
                </div>
                {errors.leader && (
                  <p className="text-xs text-rose-400 flex items-center gap-1 pt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.leader}
                  </p>
                )}
              </div>

              {/* Teammates Section Header */}
              <div className="pt-2">
                <div className="flex items-center gap-2 pb-2">
                  <Users className="h-4 w-4 text-sky-400" />
                  <h2 className="text-sm font-bold uppercase tracking-wider text-sky-300">
                    Teammates Information
                  </h2>
                </div>
                <p className="text-xs text-slate-400">
                  Enter the emails of your teammates. Adding at least one
                  teammate is required to form a team.
                </p>
              </div>

              {/* Teammate 1 (Required) */}
              <div className="space-y-2 rounded-2xl border border-sky-500/20 bg-sky-500/5 p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="member1"
                    className="flex items-center gap-2 text-sm font-semibold text-slate-200"
                  >
                    <UserCheck className="h-4 w-4 text-sky-400" />
                    <span>Teammate 1 Email</span>
                    <span className="text-xs font-bold text-sky-400">
                      (Required)
                    </span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Teammate #1
                  </span>
                </div>

                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="member1"
                    type="email"
                    placeholder="teammate1@example.com"
                    value={formData.member1}
                    onChange={(e) =>
                      handleInputChange("member1", e.target.value)
                    }
                    className={`w-full rounded-xl border pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:outline-hidden focus:ring-2 ${
                      errors.member1
                        ? "border-rose-500/80 bg-rose-950/20 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-white/15 bg-slate-950/80 focus:border-sky-400 focus:ring-sky-400/20"
                    }`}
                  />
                </div>
                {errors.member1 && (
                  <p className="text-xs text-rose-400 flex items-center gap-1 pt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.member1}
                  </p>
                )}
              </div>

              {/* Teammate 2 (Optional) */}
              <div className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/40 p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="member2"
                    className="flex items-center gap-2 text-sm font-semibold text-slate-300"
                  >
                    <UserCheck className="h-4 w-4 text-slate-400" />
                    <span>Teammate 2 Email</span>
                    <span className="text-xs font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    Teammate #2
                  </span>
                </div>

                <p className="text-xs text-slate-400">
                  Leave empty if you are competing as a two-person team.
                </p>

                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    id="member2"
                    type="email"
                    placeholder="teammate2@example.com (Optional)"
                    value={formData.member2}
                    onChange={(e) =>
                      handleInputChange("member2", e.target.value)
                    }
                    className={`w-full rounded-xl border pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:outline-hidden focus:ring-2 ${
                      errors.member2
                        ? "border-rose-500/80 bg-rose-950/20 focus:border-rose-500 focus:ring-rose-500/20"
                        : "border-white/15 bg-slate-950/80 focus:border-sky-400 focus:ring-sky-400/20"
                    }`}
                  />
                </div>
                {errors.member2 && (
                  <p className="text-xs text-rose-400 flex items-center gap-1 pt-1">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.member2}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-amber-400 via-amber-500 to-amber-600 py-4 px-6 text-base font-bold text-slate-950 shadow-xl shadow-amber-500/25 transition-all duration-300 hover:scale-[1.01] hover:bg-amber-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Forming Your Team...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-5 w-5" />
                      <span>Confirm Team Registration</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Success / Confirmed Team View */
          <div className="relative overflow-hidden rounded-3xl border border-emerald-500/40 bg-slate-900/90 p-6 sm:p-10 shadow-2xl shadow-emerald-500/10 backdrop-blur-2xl animate-fadeIn">
            {/* Header */}
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 ring-2 ring-emerald-500/40 animate-bounce">
                <CheckCircle2 className="h-9 w-9" />
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <Trophy className="h-3.5 w-3.5" />
                Team Registration Confirmed
              </div>

              <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
                {teamData?.teamName || "Contest Squad"}
              </h2>

              <p className="mt-1 text-sm text-slate-300 max-w-md">
                Your team has been formed and verified. Your squad is ready to
                compete together in the Grand Contest!
              </p>
            </div>

            {/* Digital Team Pass Card */}
            <div className="relative mx-auto my-6 max-w-xl rounded-2xl border border-white/15 bg-slate-950/90 p-6 shadow-2xl">
              {/* Cutouts for ticket aesthetic */}
              <div className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-slate-900 border-r border-white/20" />
              <div className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-slate-900 border-l border-white/20" />

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Official Team Pass
                  </span>
                  <p className="text-lg font-bold text-amber-300 tracking-wide">
                    {teamData?.teamId || "IEEE-TEAM-PASS"}
                  </p>
                </div>
                <div className="rounded-lg bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" />
                  <span>{teamData?.membersCount || 2} Members</span>
                </div>
              </div>

              {/* Members List */}
              <div className="divide-y divide-white/10 py-2">
                {/* Leader */}
                <div className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      <Crown className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        Team Leader
                      </span>
                      <p className="text-sm font-medium text-white break-all">
                        {teamData?.leader}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                    Leader
                  </span>
                </div>

                {/* Member 1 */}
                <div className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
                      <UserCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-sky-400">
                        Teammate 1
                      </span>
                      <p className="text-sm font-medium text-white break-all">
                        {teamData?.member1}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-sky-400/15 px-2.5 py-0.5 text-[10px] font-bold text-sky-300">
                    Member
                  </span>
                </div>

                {/* Member 2 (if present) */}
                {teamData?.member2 && (
                  <div className="flex items-center justify-between py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                        <UserCheck className="h-4 w-4" />
                      </div>
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                          Teammate 2
                        </span>
                        <p className="text-sm font-medium text-white break-all">
                          {teamData?.member2}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-indigo-400/15 px-2.5 py-0.5 text-[10px] font-bold text-indigo-300">
                      Member
                    </span>
                  </div>
                )}
              </div>

              {/* Timestamp Footer */}
              <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
                <span>Formed on: {teamData?.registeredAt || "Today"}</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Confirmed
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/contest-countdown"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-sky-500 active:scale-95"
              >
                <span>Contest Countdown Page</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
