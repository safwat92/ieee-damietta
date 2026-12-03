import Image from "next/image";
import Nav from "./components/Nav";
import Footer from "../../components/Footer";
import BestMemberSpotlight from "./components/BestMemberSpotlight";
import TrackGallerySlider from "./components/TrackGallerySlider";
import BestMemberCard from "./components/bestMemberCard";
const trackName = "Microcontrollers";

export const metadata = {
    title: "Microcontrollers Track",
    description:
        "Learn microcontroller programming and interfacing at IEEE Damietta RAS. Led by Head Eng. Yahia Hagag, Vice Head Eng. Omar Salama, and featuring Best Member Eyad Waleed Ayad.",
    keywords: [
        "IEEE Damietta",
        "Microcontrollers",
        "PIC Microcontroller",
        "AVR",
        "Embedded Hardware",
        "RAS Track",
        "Damietta University",
    ],
    alternates: {
        canonical: "https://ieeedamietta.org/tracks/micro",
    },
    openGraph: {
        title: "IEEE Damietta | Microcontrollers Track",
        description:
            "Meet the leadership and best member behind the IEEE Damietta Microcontrollers track.",
        url: "https://ieeedamietta.org/tracks/micro",
        images: ["/images/logo.jpg"],
    },
};

const trackTeam = {
    viceHead: {
        name: "Eng. Omar Salama",
        title: "Vice Head | Instructor",
        photo: "/images/branch-members/salama.jpg",
    },
    instructor: {
        name: "Eng. Yahia Hagag",
        title: "Head | Instructor",
        photo: "/images/branch-members/yahia.jpg",
    },
    technicalSupport: [
        {
            name: "Ahmed Safwat",
            title: "Technical Support",

            photo: "/images/branch-members/PHOTO-2026-06-24-20-06-03.jpg",
        },
        {
            name: "Rovana Mohamed",
            title: "Technical Support",
            photo: "/images/branch-members/PHOTO-2026-07-24-16-39-42.jpg",
        },
        {
            name: "Rahma Sadoun",
            title: "Technical Support",
            photo: "/images/branch-members/PHOTO-2026-07-24-16-40-00.jpg",
        },
        {
            name: "Dalia Elagawy",
            title: "Technical Support",
            photo: "/images/branch-members/PHOTO-2026-07-24-17-58-27.jpg",
        },
    ],
    bestMember: {
        name: "Eyad Waleed Ayad",
        title: "Best Member",
        description: `The standout member of the ${trackName} track this season, excelling in execution, collaboration, and creativity.`,
        photo: "/images/branch-members/eyad-waleed.jpeg",
    },
};

const gallery = [
    "/images/ras/1.png",
    "/images/ras/3.png",
    "/images/ras/4.png",
    "/images/ras/5.png",
    "/images/ras/7.png",
    "/images/ras/8.png",
];

const bubbles = [
    {
        id: 1,
        className:
            "-top-24 -left-24 w-72 h-72 md:w-96 md:h-96 bg-gradient-to-br from-purple-600/40 via-fuchsia-500/30 to-indigo-500/20",
    },
    {
        id: 2,
        className:
            "top-1/4 -right-28 w-80 h-80 md:w-[28rem] md:h-[28rem] bg-gradient-to-tr from-violet-600/35 via-pink-500/25 to-amber-300/20",
    },
    {
        id: 3,
        className:
            "top-1/2 left-1/3 w-72 h-72 md:w-96 md:h-96 bg-gradient-to-tl from-indigo-600/35 via-purple-500/30 to-cyan-400/20",
    },
];

const page = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
            <Nav />


            {bubbles.map((bubble) => (
                <div
                    key={bubble.id}
                    style={bubble.style}
                    className={`absolute rounded-full blur-3xl will-change-transform ${bubble.className}`}
                />
            ))}

            <main className="relative overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden">
                    <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-amber-400/25 " />
                    <div className="absolute right-0 top-24 h-48 w-48 rounded-full bg-fuchsia-500/20" />
                    <div className="absolute left-1/2 top-40 h-32 w-32 rounded-full bg-sky-400/20" />
                </div>

                <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="relative mb-12 space-y-4 text-center">
                        <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-px bg-linear-to-r from-transparent via-amber-300/40 to-transparent" />
                        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                            <span className="bg-linear-to-r from-amber-200 via-white to-sky-200 bg-clip-text text-transparent">
                                Meet the {trackName} Track Team
                            </span>
                        </h1>
                        <p className="mx-auto max-w-2xl text-slate-300 sm:text-lg">
                            Discover the leadership, instructor, and technical
                            support behind the {trackName} track — crowned by
                            our celebratory best member highlight.
                        </p>
                    </div>

                    <div className="grid gap-8" id="instructors">
                        <div className="space-y-8">
                            <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
                                <h2 className="mb-6 text-2xl font-bold text-white">
                                    Heads
                                </h2>
                                <div className="grid gap-6 lg:grid-cols-2">
                                    <div className="rounded-[1.75rem] border border-white/10 bg-slate-800/80 p-6 shadow-lg">
                                        <div className="flex flex-col items-center gap-5 text-center">
                                            <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-amber-400/30 bg-slate-800">
                                                <Image
                                                    src={
                                                        trackTeam.instructor
                                                            .photo
                                                    }
                                                    alt={
                                                        trackTeam.instructor
                                                            .name
                                                    }
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div>
                                                <p className="text-lg font-semibold">
                                                    {trackTeam.instructor.name}
                                                </p>
                                                <p className="text-sm text-slate-400">
                                                    {trackTeam.instructor.title}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="rounded-[1.75rem] border border-white/10 bg-slate-800/80 p-6 shadow-lg">
                                        <div className="flex flex-col items-center gap-5 text-center">
                                            <div className="relative h-44 w-44 overflow-hidden rounded-full border-4 border-cyan-500/30 bg-slate-800">
                                                <Image
                                                    src={
                                                        trackTeam.viceHead.photo
                                                    }
                                                    alt={
                                                        trackTeam.viceHead.name
                                                    }
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div>
                                                <p className="text-lg font-semibold">
                                                    {trackTeam.viceHead.name}
                                                </p>
                                                <p className="text-sm text-slate-400">
                                                    {trackTeam.viceHead.title}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div
                                id="technical-support"
                                className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <h2 className="text-2xl font-bold">
                                            Technical Support
                                        </h2>
                                        <p className="mt-2 text-slate-400">
                                            Our technical support team is ready
                                            to help you with programming,
                                            hardware, and tools.
                                        </p>
                                    </div>
                                    <div className="rounded-full bg-sky-500/15 px-4 py-2 text-sm font-semibold text-sky-200">
                                        Team Support
                                    </div>
                                </div>

                                <div className="mt-8 grid gap-6 md:grid-cols-2">
                                    {trackTeam.technicalSupport.map(
                                        (support) => (
                                            <div
                                                key={support.name}
                                                className="rounded-[1.75rem] border border-white/10 bg-slate-800/80 p-5 shadow-lg"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="relative h-20 w-20 overflow-hidden rounded-3xl border border-slate-700 bg-slate-900">
                                                        <Image
                                                            src={support.photo}
                                                            alt={support.name}
                                                            fill
                                                            className="object-cover object-top"
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold">
                                                            {support.name}
                                                        </p>
                                                        <p className="text-sm text-slate-400">
                                                            {support.title}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="py-12" id="sessions">
                        <TrackGallerySlider
                            images={gallery}
                            track={"Microcontrollers Session"}
                        />
                    </div>

                    <div>
                        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl text-center mb-40">
                            <span className="bg-linear-to-r from-amber-200 via-white to-sky-200 bg-clip-text text-transparent">
                                Now, Our best members!
                            </span>
                        </h1>

                        <div
                            id="best-members"
                            className="py-6 flex gap-8 flex-col md:flex-row"
                        >
                            <BestMemberCard rank={2} />
                            <BestMemberCard
                                className="md:-translate-y-20"
                                rank={1}
                            />
                            <BestMemberCard rank={3} />
                        </div>
                    </div>
                </section>

                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" id="final-projects">
                    <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl text-center mb-20">
                        <span className="bg-linear-to-r from-amber-200 via-white to-sky-200 bg-clip-text text-transparent">
                            The Final Projects!!
                        </span>
                    </h1>

                    <div>
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40 flex flex-col-reverse md:flex-row gap-8 mb-10">
                            <div className="flex-1">
                                <h2 className="mb-6 text-2xl font-bold text-white">
                                    Project 1
                                </h2>
                                <p>
                                    Lorem, ipsum dolor sit amet consectetur
                                    adipisicing elit. Ipsam illo nulla explicabo
                                    nihil consequuntur a, minus molestias vel!
                                    Nihil nobis repellendus voluptatem sed
                                    maxime asperiores magnam odio perspiciatis
                                    iure nemo?
                                </p>

                                <ol>
                                    <h2 className="my-4 text-2xl font-bold text-white">
                                        Team members:
                                    </h2>
                                    <li>1. jfsfjlk</li>
                                    <li>2. jfsfjlk</li>
                                    <li>3. jfsfjlk</li>
                                </ol>

                                <a
                                    href=""
                                    className={`mt-12 group flex flex-col gap-3 rounded-3xl border p-5 text-left transition-all duration-200 border-sky-400/40 bg-sky-500/10 shadow-[0_20px_55px_-38px_rgba(56,189,248,0.6)]}`}
                                >Project link</a>
                            </div>

                            <div className="flex-1">
                                <img
                                    src="/images/workshops/micro-project1.jpeg"
                                    alt="fjkls"
                                    className=" ml-auto rounded-[2rem]"
                                />
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40 flex flex-col-reverse md:flex-row gap-8">
                            <div className="flex-1">
                                <h2 className="mb-6 text-2xl font-bold text-white">
                                    Project 1
                                </h2>
                                <p>
                                    Lorem, ipsum dolor sit amet consectetur
                                    adipisicing elit. Ipsam illo nulla explicabo
                                    nihil consequuntur a, minus molestias vel!
                                    Nihil nobis repellendus voluptatem sed
                                    maxime asperiores magnam odio perspiciatis
                                    iure nemo?
                                </p>

                                <ol>
                                    <h2 className="my-4 text-2xl font-bold text-white">
                                        Team members:
                                    </h2>
                                    <li>1. jfsfjlk</li>
                                    <li>2. jfsfjlk</li>
                                    <li>3. jfsfjlk</li>
                                </ol>

                                <a
                                    href=""
                                    className={`mt-12 group flex flex-col gap-3 rounded-3xl border p-5 text-left transition-all duration-200 border-sky-400/40 bg-sky-500/10 shadow-[0_20px_55px_-38px_rgba(56,189,248,0.6)]}`}
                                >Project link</a>
                            </div>

                            <div className="flex-1">
                                <img
                                    src="/images/workshops/micro-project1.jpeg"
                                    alt="fjkls"
                                    className=" ml-auto rounded-[2rem]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default page;
