"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function TrackGallerySlider({ track, images }) {
    if (!images?.length) return null;

    return (
        <section className="relative mb-20 overflow-hidden py-4 w-full">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
                    IEEE Highlights
                </p>
                <h1 className="my-6 text-4xl font-semibold tracking-tight sm:my-10 sm:text-5xl">
                    <span className="bg-gradient-to-r from-amber-200 via-white to-sky-200 bg-clip-text text-transparent">
                        Unforgettable Moments from the {track} Track
                    </span>
                </h1>
            </div>

            {/* Fade edges خفيف وضيق عشان يوسع مساحة الرؤية يمين وشمال */}
            <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#050816] to-transparent sm:w-10" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[#050816] to-transparent sm:w-10" />

                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={20}
                    slidesPerView="auto"
                    loop={images.length > 3}
                    speed={14000}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    className="[&_.swiper-wrapper]:!ease-linear [&_.swiper-wrapper]:items-center"
                >
                    {images.map((src, index) => (
                        <SwiperSlide
                            key={`${src}-${index}`}
                            className="!w-auto py-4"
                        >
                            <div className="group relative h-64 w-[340px] overflow-hidden rounded-3xl border border-white/15 bg-slate-900/80 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-all duration-500 hover:-translate-y-1.5 hover:border-sky-300/45 hover:shadow-[0_25px_60px_rgba(56,189,248,0.16)] sm:h-72 sm:w-[420px] lg:h-80 lg:w-[460px]">
                                <Image
                                    src={src}
                                    alt={`${track} moment ${index + 1}`}
                                    fill
                                    sizes="(max-width: 640px) 340px, (max-width: 1024px) 420px, 460px"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    priority={index === 0}
                                />

                                {/* طبقة تظليل خفيفة جداً لتعميق الإحساس بالـ depth */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-50" />

                                {/* Badge صغير يظهر بوضوح عند الـ hover */}
                                <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/70 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md transition-all duration-300 group-hover:border-amber-200/40">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                                    <span>Moment #{String(index + 1).padStart(2, "0")}</span>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}