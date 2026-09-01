import React from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import ContestCountdownClient from "./components/ContestCountdownClient";

export const metadata = {
  title: "Contest Countdown & Registration | IEEE Damietta",
  description:
    "Register for the IEEE Damietta Grand Technical Championship. Count down the remaining hours, select your competitive engineering track, and claim your spot.",
  keywords: [
    "IEEE Damietta Contest",
    "Engineering Competition",
    "Hackathon",
    "Robotics Contest",
    "Competitive Programming",
    "Embedded Systems Challenge",
    "Damietta University",
  ],
  alternates: {
    canonical: "https://ieeedamietta.org/contest-countdown",
  },
  openGraph: {
    title: "IEEE Damietta Grand Championship & Contest",
    description:
      "Countdown is ticking! Register now for the IEEE Damietta annual technical competition across RAS, PES, and CS tracks.",
    url: "https://ieeedamietta.org/contest-countdown",
    images: [
      {
        url: "/images/logo.jpg",
        width: 1200,
        height: 630,
        alt: "IEEE Damietta Contest Countdown",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IEEE Damietta Contest Countdown & Registration",
    description:
      "Join the university's premier technical contest. Select your track and register before time runs out.",
    images: ["/images/logo.jpg"],
  },
};

export default function ContestCountdownPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-sky-500 selection:text-white">
      <Nav />
      <ContestCountdownClient />
      <Footer />
    </div>
  );
}

