import TrackHubPage from "../components/TrackHubPage";
import { trackHubs } from "../data/trackHubs";

export const metadata = {
  title: "CS Track (Computer Society)",
  description:
    "IEEE Damietta Computer Society track — Competitive Programming, algorithms, problem-solving, and computer science workshops.",
  keywords: [
    "IEEE Damietta CS",
    "Computer Society",
    "Competitive Programming",
    "Algorithms",
    "Problem Solving",
    "Computer Science",
    "Damietta University",
  ],
  alternates: {
    canonical: "https://ieeedamietta.org/tracks/cs",
  },
  openGraph: {
    title: "IEEE Damietta | Computer Society (CS)",
    description:
      "Join the Computer Society track and sharpen your competitive programming and software skills with IEEE Damietta.",
    url: "https://ieeedamietta.org/tracks/cs",
    images: ["/images/logo.jpg"],
  },
};

export default function CsPage() {
  return <TrackHubPage hub={trackHubs.cs} />;
}
