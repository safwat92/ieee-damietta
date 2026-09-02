import React from "react";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import TeamRegistrationClient from "./components/TeamRegistrationClient";

export const metadata = {
  title: "Team Registration | IEEE Damietta Contest",
  description:
    "Assemble and register your team for the IEEE Damietta Grand Contest. Enter your registered leader email and teammates to secure your squad spot.",
  keywords: [
    "IEEE Damietta Team Registration",
    "Contest Teams",
    "Hackathon Teams",
    "Engineering Competition Squad",
    "Damietta University",
  ],
  alternates: {
    canonical: "https://ieeedamietta.org/contest-countdown/teams",
  },
  openGraph: {
    title: "Team Registration | IEEE Damietta Contest",
    description:
      "Form your squad for the IEEE Damietta Grand Technical Championship. Team leaders can register their team members now.",
    url: "https://ieeedamietta.org/contest-countdown/teams",
    images: [
      {
        url: "/images/logo.jpg",
        width: 1200,
        height: 630,
        alt: "IEEE Damietta Team Registration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Team Registration | IEEE Damietta Contest",
    description:
      "Form your squad for the IEEE Damietta Grand Technical Championship.",
    images: ["/images/logo.jpg"],
  },
};

export default function ContestTeamsPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-sky-500 selection:text-white">
      <Nav />
      <TeamRegistrationClient />
      <Footer />
    </div>
  );
}
