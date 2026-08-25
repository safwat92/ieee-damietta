import TrackHubPage from "../components/TrackHubPage";
import { trackHubs } from "../data/trackHubs";

export const metadata = {
  title: "RAS Track (Robotics & Automation)",
  description:
    "IEEE Damietta RAS track — Robotics & Automation Society workshops including Microcontrollers, Industrial Automation, Advanced Electronics, Basic Electronics, and Embedded Systems.",
  keywords: [
    "IEEE Damietta RAS",
    "Robotics & Automation Society",
    "Damietta University Robotics",
    "Microcontrollers",
    "Embedded Systems",
    "Industrial Automation",
  ],
  alternates: {
    canonical: "https://ieeedamietta.org/tracks/ras",
  },
  openGraph: {
    title: "IEEE Damietta | Robotics & Automation Society (RAS)",
    description:
      "Explore robotics, automation, and electronics workshops led by the IEEE Damietta RAS track.",
    url: "https://ieeedamietta.org/tracks/ras",
    images: ["/images/logo.jpg"],
  },
};

export default function RasPage() {
  return <TrackHubPage hub={trackHubs.ras} />;
}
