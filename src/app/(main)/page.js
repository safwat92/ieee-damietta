import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Header from "./components/Header";
import Members from "./components/Members";
import Vision from "./components/Vision";
import Partners from "./components/Partners";
import Achievments from "./components/Achievments";
import Questions from "./components/Questions";
import Chatbot from "./components/Chatbot";

export const metadata = {
  title: {
    absolute: "IEEE Damietta Student Branch",
  },
  description:
    "IEEE Damietta Student Branch official website. Discover workshops, events, member benefits, partners, achievements, and join our technical community.",
  keywords: [
    "IEEE Damietta",
    "University of Damietta",
    "technical community",
    "student branch",
    "engineering events",
    "workshops",
    "IEEE DSB",
  ],
  alternates: {
    canonical: "https://ieeedamietta.org/",
  },
  openGraph: {
    siteName: "IEEE Damietta Student Branch",
    title: "IEEE Damietta Student Branch",
    description:
      "Welcome to the official IEEE Damietta Student Branch site. Explore events, workshops, membership and technical community programs.",
    url: "https://ieeedamietta.org/",
    images: [
      {
        url: "/images/logo.jpg",
        width: 1200,
        height: 630,
        alt: "IEEE Damietta Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IEEE Damietta Student Branch",
    description:
      "Explore IEEE Damietta's official homepage and join our engineering student community.",
    images: ["/images/logo.jpg"],
  },
};

const Hello = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "IEEE Damietta Student Branch",
    "alternateName": ["IEEE Damietta", "IEEE DSB"],
    "url": "https://ieeedamietta.org/",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <Header />
      <Members />
      <Vision />
      <Achievments />
      <Partners />
      <Questions />
      <Footer />
      <Chatbot />
    </>
  );
};

export default Hello;