import TrackHubPage from "../components/TrackHubPage";
import { trackHubs } from "../data/trackHubs";

export const metadata = {
  title: "PES Track (Power & Energy)",
  description:
    "IEEE Damietta PES track — Power & Energy Society workshops including SolidWorks Simulation, ANSYS Mechanical Analysis, MPS Manufacturing, and Mechanical Design.",
  keywords: [
    "IEEE Damietta PES",
    "Power & Energy Society",
    "SolidWorks",
    "ANSYS",
    "Mechanical Design",
    "MPS Manufacturing",
    "Damietta University Engineering",
  ],
  alternates: {
    canonical: "https://ieeedamietta.org/tracks/pes",
  },
  openGraph: {
    title: "IEEE Damietta | Power & Energy Society (PES)",
    description:
      "Discover mechanical design, CAD simulation, and power engineering workshops led by the IEEE Damietta PES track.",
    url: "https://ieeedamietta.org/tracks/pes",
    images: ["/images/logo.jpg"],
  },
};

export default function PesPage() {
  return <TrackHubPage hub={trackHubs.pes} />;
}
