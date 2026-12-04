"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import { ArrowUpRight, ChevronLeft, ChevronRight, Cpu } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const MICROCONTROLLERS_SESSIONS = [
    {
        id: 1,
        sessionLabel: "Session 01",
        title: "Track Kickoff & Microcontrollers Roadmap",
        image: "/images/sessions/session-2.png", // غيّرها لمسار صورة Session 1
        keyPoints: [
            "IEEE DSB board & Microcontrollers track roadmap",
            "Basic electricity & analog vs. digital signals",
            "Arduino IDE essentials, sensors & level 1/2 overview",
        ],
        canvaUrl: "https://canva.link/5lt1q4muxv90t79",
    },
    {
        id: 2,
        sessionLabel: "Session 02",
        title: "Memory Architecture: Flash vs. RAM",
        image: "/images/sessions/session-3.png",
        keyPoints: [
            "Non-volatile Flash vs. runtime volatile SRAM",
            "Capacity comparisons across Uno/Nano, Mega & ESP32",
            "Stack vs. Heap fundamentals & evaluation mindset",
        ],
        canvaUrl: "https://canva.link/y1895cjli765ur6",
    },
    {
        id: 3,
        sessionLabel: "Session 03",
        title: "Naming Conventions & Technical Communication",
        image: "/images/sessions/session-4.png",
        keyPoints: [
            "Valid identifier rules & avoiding reserved keywords",
            "PascalCase / naming conventions for clean code",
            "Professional email formatting & presenting your work",
        ],
        canvaUrl: "https://canva.link/qggsqah4g1w8ysl",
    },
    {
        id: 4,
        sessionLabel: "Session 04",
        title: "Microcontrollers Core Session 04",
        image: "/images/sessions/session-5.png",
        keyPoints: [
            "Hands-on microcontroller hardware & circuit concepts",
            "Practical embedded debugging & workflow tips",
            "Full presentation deck & session reference slides",
        ],
        canvaUrl: "https://canva.link/sqjyhx440hx6m0y",
    },
    {
        id: 5,
        sessionLabel: "Session 05",
        title: "Microcontrollers Core Session 05",
        image: "/images/sessions/session-6.png",
        keyPoints: [
            "Building practical peripheral & actuator control logic",
            "Structuring readable and maintainable embedded code",
            "Full presentation deck & session reference slides",
        ],
        canvaUrl: "https://canva.link/rnu6jtmgjzxisn4",
    },
    {
        id: 6,
        sessionLabel: "Session 06",
        title: "Microcontrollers Core Session 06",
        image: "/images/sessions/session-7.png",
        keyPoints: [
            "Interfacing modules & handling real-world signals",
            "Avoiding common hardware & timing pitfalls",
            "Full presentation deck & session reference slides",
        ],
        canvaUrl: "https://canva.link/gyac6nicoq17eez",
    },
    {
        id: 7,
        sessionLabel: "Session 07",
        title: "Microcontrollers Advanced Session 07",
        image: "/images/sessions/session-1.png",
        keyPoints: [
            "Deeper embedded system design & architecture concepts",
            "Practical integration patterns for track projects",
            "Full presentation deck & session reference slides",
        ],
        canvaUrl: "https://canva.link/vxgsxv9a0g5tb1k",
    },
    {
        id: 8,
        sessionLabel: "Session 08",
        title: "Microcontrollers Wrap-Up & Practice Session 08",
        image: "/images/sessions/session-1.png",
        keyPoints: [
            "Consolidating core microcontroller & firmware skills",
            "Preparing for hands-on builds & technical evaluations",
            "Full presentation deck & session reference slides",
        ],
        canvaUrl: "https://canva.link/9js5wfwtuiafi3g",
    },
];

export default function Sessions() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
                        Microcontrollers Track
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                        <span className="bg-gradient-to-r from-amber-200 via-white to-sky-200 bg-clip-text text-transparent">
                            Sessions &amp; Slide Decks
                        </span>
                    </h2>
                </div>

                {/* Custom Navigation Buttons */}
                <div className="flex items-center gap-2.5 self-start sm:self-auto">
                    <button
                        ref={prevRef}
                        type="button"
                        aria-label="Previous session"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/85 text-slate-200 transition hover:border-sky-300/45 hover:text-white active:scale-95"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                        ref={nextRef}
                        type="button"
                        aria-label="Next session"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/85 text-slate-200 transition hover:border-sky-300/45 hover:text-white active:scale-95"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {/* Swipable Cards Slider */}
            <Swiper
                modules={[Navigation, Pagination, A11y]}
                spaceBetween={20}
                slidesPerView={1.12}
                grabCursor={true}
                pagination={{ clickable: true }}
                navigation={{
                    prevEl: prevRef.current,
                    nextEl: nextRef.current,
                }}
                onBeforeInit={(swiper) => {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                }}
                breakpoints={{
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 22,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 24,
                    },
                }}
                className="sessions-swiper !pb-12"
            >
                {MICROCONTROLLERS_SESSIONS.map((session) => (
                    <SwiperSlide key={session.id} className="!h-auto">
                        <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/45">
                            <div>
                                {/* Session Image */}
                                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                                    <img
                                        src={session.image}
                                        alt={session.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/75 px-3 py-1 text-[11px] font-medium text-amber-200 backdrop-blur-md">
                                        <Cpu className="h-3 w-3 text-sky-300" />
                                        {session.sessionLabel}
                                    </span>
                                </div>

                                {/* Title & Key Points */}
                                <div className="p-5">
                                    <h3 className="text-lg font-semibold leading-snug text-white">
                                        {session.title}
                                    </h3>

                                    <ul className="mt-4 space-y-2 text-sm text-slate-300">
                                        {session.keyPoints.map((point, idx) => (
                                            <li
                                                key={idx}
                                                className="flex items-start gap-2.5"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                                                <span className="leading-relaxed">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Canva Slide Button */}
                            <div className="px-5 pb-5 pt-1">
                                <a
                                    href={session.canvaUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-300/30 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-100 transition hover:border-amber-200/50 hover:bg-amber-300/15 hover:text-amber-100"
                                >
                                    <span>Open Canva Slides</span>
                                    <ArrowUpRight className="h-4 w-4" />
                                </a>
                            </div>
                        </article>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Optional styling for Swiper pagination dots */}
            <style jsx global>{`
                .sessions-swiper .swiper-pagination-bullet {
                    background: rgba(148, 163, 184, 0.45);
                    opacity: 1;
                }
                .sessions-swiper .swiper-pagination-bullet-active {
                    background: #fde68a;
                    width: 20px;
                    border-radius: 9999px;
                }
            `}</style>
        </section>
    );
}