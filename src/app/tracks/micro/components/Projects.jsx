"use client";

import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
} from "framer-motion";
import { ArrowUpRight, Cpu, Sparkles, Users } from "lucide-react";

const PROJECTS = [
    {
        id: 1,
        badge: "Smart EV Charging Station",
        title: "Charging System Prototype",
        description:
            "An automated dual-lane electric vehicle charging station prototype featuring wireless charging indicators, a scan-based access zone, status display integration, and servo-controlled entry barriers for organized charging bay flow.",
        teamMembers: [
            "Ahmed Aziza",
            "Eyad Waleed",
            "Youssef Gabr",
            "Haneen Shatta",
            "Rawda Ashraf",
            "Rahma Sadoon",
        ],
        image: "/images/workshops/micro-project1.jpeg",
        projectUrl: "https://smart-city-puce-two.vercel.app/energy.html",
    },
    {
        id: 2,
        badge: "Industrial Automation",
        title: "Automated Production Line",
        description:
            "A modular conveyor-based production line prototype built with laser-cut wooden stages, stepper motor drive units, sensing and sorting stations, and wired control modules for handling and routing items along the line.",
        teamMembers: [
            "Ali Fouad",
            "Hour Qassem",
            "Yassin El-Kilany",
            "Amgad Basal",
            "Rovana Mohamed"
        ],
        image: "/images/workshops/micro-project2.jpeg",
        projectUrl: "https://smart-city-puce-two.vercel.app/factory.html",
    },
    {
        id: 3,
        badge: "Power & Multi-Channel Control",
        title: "Multi-Channel Power & Load Control System",
        description:
            "A centralized hardware power regulation and multi-channel switching system combining a step-down transformer and capacitor filter stage, heatsink-equipped driver modules, and multi-channel relay switching to drive multiple external loads reliably.",
        teamMembers: [
            "Mahmoud Mahfouz",
            "Ali Younes",
            "Amr",
        ],
        image: "/images/workshops/micro-project3.jpeg",
        projectUrl: "https://smart-city-puce-two.vercel.app/smart-city.html",
    },
    {
        id: 4,
        badge: "Home Automation & Energy Metering",
        title: "Smart Home & Energy Monitoring System",
        description:
            "A laser-cut smart home model integrating keypad access control, LCD status display feedback, an energy meter enclosure, automated yard/awning elements, and wired room sensors for home automation and power monitoring.",
        teamMembers: [
            "Jana Belal",
            "Hend",
            "Aya Mohamed",
            "Roaa Elshamy",
            "Zainab Khaled",
            "Dalia El-Agawy",
        ],
        image: "/images/workshops/micro-project4.jpeg", // غيّرها لمسار الصورة الرابعة
        projectUrl: "https://smart-city-puce-two.vercel.app/smart-home.html",
    },
    {
        id: 5,
        badge: "Battery Diagnostics & Management",
        title: "18650 Battery Analyzer & Optimizer",
        description:
            "A benchtop battery testing and conditioning unit housed in an angled laser-cut enclosure with a dedicated 18650 cell bay, tactile control buttons, power switch, and a menu-driven display supporting charge, discharge, analysis, internal resistance testing, storage mode, and live monitoring.",
        teamMembers: [
            "Abdelrahman Elshehaby",
            "Mohamed Hegazy",
            "Abdelrahman Mohamed",
            "Mohamed El Shabrawy",
            "Omar Yasser",
        ],
        image: "/images/workshops/micro-project5.jpeg", // غيّرها لمسار الصورة الخامسة
        projectUrl: "https://smart-city-puce-two.vercel.app/battery.html",
    },
];

function ParallaxProjectCard({ project, index }) {
    const cardRef = useRef(null);

    // Track scroll progress across this specific card
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"],
    });

    // Smooth spring physics so Intel MacBook / lower-refresh screens stay silky
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 26,
        mass: 0.4,
    });

    // Parallax transforms for depth layers
    const imageY = useTransform(smoothProgress, [0, 1], [-28, 28]);
    const imageScale = useTransform(smoothProgress, [0, 0.5, 1], [1.08, 1.02, 1.08]);
    const glowY = useTransform(smoothProgress, [0, 1], [-45, 55]);
    const glowX = useTransform(smoothProgress, [0, 1], [index % 2 === 0 ? 25 : -25, index % 2 === 0 ? -25 : 25]);
    const tagY = useTransform(smoothProgress, [0, 1], [14, -14]);

    return (
        <motion.article
            ref={cardRef}
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.18 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-[2rem] border border-white/15 bg-slate-900/85 p-6 shadow-[0_24px_65px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-sky-300/45 sm:p-8"
        >
            {/* Parallax Ambient Glow inside Card */}
            <motion.div
                style={{ y: glowY, x: glowX }}
                className="pointer-events-none absolute -top-24 right-10 h-56 w-56 rounded-full bg-gradient-to-tr from-sky-400/20 via-violet-500/15 to-amber-300/15 blur-3xl will-change-transform"
            />

            <div className="relative flex flex-col-reverse items-center gap-8 md:flex-row">
                {/* Project Details Column */}
                <div className="w-full flex-1">
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.4, delay: 0.05 }}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/80 px-3.5 py-1 text-xs font-medium text-amber-200"
                    >
                        <Cpu className="h-3.5 w-3.5 text-sky-300" />
                        <span>{project.badge}</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl"
                    >
                        <span className="bg-gradient-to-r from-amber-200 via-white to-sky-200 bg-clip-text text-transparent">
                            {project.title}
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.45, delay: 0.15 }}
                        className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base"
                    >
                        {project.description}
                    </motion.p>

                    {/* Team Members */}
                    {project.teamMembers?.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false, amount: 0.25 }}
                            transition={{ duration: 0.45, delay: 0.2 }}
                            className="mt-6"
                        >
                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-sky-200/90">
                                <Users className="h-4 w-4 text-amber-300" />
                                <span>Team Members</span>
                            </div>

                            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {project.teamMembers.map((member, idx) => (
                                    <motion.li
                                        key={`${project.id}-member-${idx}`}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: false, amount: 0.2 }}
                                        transition={{
                                            duration: 0.3,
                                            delay: 0.22 + idx * 0.04,
                                        }}
                                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-slate-950/65 px-3.5 py-2 text-sm text-slate-200 transition-colors duration-200 hover:border-sky-300/30"
                                    >
                                        <span className="font-mono text-xs font-semibold text-amber-300">
                                            {String(idx + 1).padStart(2, "0")}
                                        </span>
                                        <span>{member}</span>
                                    </motion.li>
                                ))}
                            </ol>
                        </motion.div>
                    )}

                    {/* Project Link */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.25 }}
                        transition={{ duration: 0.4, delay: 0.28 }}
                    >
                        <a
                            href={project.projectUrl || "#"}
                            target={project.projectUrl ? "_blank" : undefined}
                            rel={
                                project.projectUrl
                                    ? "noopener noreferrer"
                                    : undefined
                            }
                            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-300/35 bg-sky-400/10 px-5 py-3 text-sm font-semibold text-sky-100 shadow-[0_14px_35px_-20px_rgba(56,189,248,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-200/50 hover:bg-amber-300/15 hover:text-amber-100 sm:w-auto"
                        >
                            <span>Project Link</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    </motion.div>
                </div>

                {/* Parallax Project Image Column */}
                <div className="w-full flex-1">
                    <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-slate-950/90 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.6)]">
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.35rem]">
                            <motion.img
                                src={project.image}
                                alt={project.title}
                                style={{ y: imageY, scale: imageScale }}
                                className="h-full w-full object-cover will-change-transform"
                            />

                            {/* Depth gradient overlay */}
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />

                            {/* Counter-parallax floating badge */}
                            <motion.div
                                style={{ y: tagY }}
                                className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 font-mono text-[11px] text-amber-200 backdrop-blur-md will-change-transform"
                            >
                                <Sparkles className="h-3 w-3 text-sky-300" />
                                <span>PRJ_{String(project.id).padStart(2, "0")}</span>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.article>
    );
}

export default function ProjectsSection() {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    // Section-level background blob parallax
    const blobY = useTransform(scrollYProgress, [0, 1], [-60, 90]);

    return (
        <section
            ref={sectionRef}
            className="relative"
        >
            <motion.div
                style={{ y: blobY }}
                className="pointer-events-none absolute -top-40 -right-80 h-80 w-80 rounded-full bg-gradient-to-tr from-violet-600/35 via-pink-500/25 to-amber-300/20 blur-3xl will-change-transform md:h-[28rem] md:w-[28rem]"
            />

            <div className="space-y-10">
                {PROJECTS.map((project, index) => (
                    <ParallaxProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                    />
                ))}
            </div>
        </section>
    );
}