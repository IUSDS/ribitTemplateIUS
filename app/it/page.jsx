import AboutUs from "@/components/AboutUs/AboutUs";
import AboutUs2 from "@/components/AboutUs/AboutUs2";
import Hero from "@/components/Hero/Hero";
import {
  aboutUsData2Italian,
  aboutUsDataItalian,
} from "@/utils/data/aboutUsData/data";
import { heroDataItalian } from "@/utils/data/heroData/data";

// app/layout.js

export const metadata = {
  title: "Home | Rib-It Boats",
  description:
    "Scopri Rib-It Boats: gommoni rigidi personalizzati di alta qualità, costruiti negli Stati Uniti con scafi in alluminio, tubolari in Hypalon e dimensioni da 11 a 28 piedi.",
  keywords: [
    "Rib-It Boats",
    "RIB personalizzato",
    "gommoni rigidi",
    "RIB in alluminio",
    "tubolari Hypalon",
    "costruttore di barche USA",
    "barche leggere",
    "barche artigianali",
    "gommoni gonfiabili",
    "imbarcazioni marine durevoli",
  ],
  openGraph: {
    title: "Home | Rib-It Boats",
    description:
      "Scopri Rib-It Boats: gommoni rigidi personalizzati di alta qualità con scafi in alluminio e tubolari Hypalon, costruiti negli Stati Uniti.",
    url: "https://ribitboats.com",
    images: [
      {
        url: "https://ribitboats.vercel.app/images/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Gommone RIB personalizzato Rib-It",
      },
    ],
  },
  other: {
    instagram: "https://www.instagram.com/ribitboats",
  },
};

/**
 * Home (Italian) component.
 * Renders the Italian version of the landing page.
 */
export default function Home() {
  return (
    <main className="flex flex-col gap-36">
      <Hero heroData={heroDataItalian} />
      <AboutUs aboutUsData={aboutUsDataItalian} />
      <AboutUs2
        text={aboutUsData2Italian.welcomeNote}
        abtUsImg={aboutUsData2Italian.aboutUsimg2}
        heading1={aboutUsData2Italian.mainHeading1}
        heading2={
          aboutUsData2Italian.mainHeading2
            ? aboutUsData2Italian.mainHeading2
            : ""
        }
        direction={"lr"}
        type={"home"}
      />
    </main>
  );
}
