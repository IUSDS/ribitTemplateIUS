import React from "react";
import Image from "next/image";
import Link from "next/link";
import BossAudioLogo from "./partnersLogoSVG/BossAudioLogo";

export default function PartnersSection() {
  const partners = [
    { name: "Suzuki Marine", href: "https://www.suzukimarine.com/", src: "/partners/partner1.png" },
    { name: "Tohatsu Outboards", href: "https://www.tohatsu.com/marine/int/", src: "/partners/partner2.png" },
    { name: "Garmin Marine", href: "https://maps.garmin.com/en-US/marine?key=dr5redntqs69", src: "/partners/partner3.png" },
    { name: "Raymarine", href: "https://www.raymarine.com/en-us", src: "/partners/partner4.png" },

    // Partner 5 uses custom SVG for Boss Audio
    { name: "Boss Audio", href: "https://bossaudio.com/collections/marine", type: "svg" },

    { name: "Sunbrella", href: "https://www.sunbrella.com/", src: "/partners/partner6.png" },
    { name: "Permateek", href: "https://www.permateek.com/", src: "/partners/partner7.png" },
    { name: "Orca Hypalon", href: "https://orca.eu/en/", src: "/partners/partner8.png" },
    { name: "BoatDay Apparel", href: "https://www.boatdayapparel.com/", src: "/partners/partner9.png" },
  ];

  return (
    <section className="relative w-full bg-white">
      {/* Subtle breaker */}
      <div className="h-[10px] w-full bg-gradient-to-b from-black/10 to-transparent" />

      <div className="mx-auto w-full max-w-8xl px-4 py-10 sm:px-6 sm:py-16 lg:px-12">
        <div className="flex flex-col items-center justify-center gap-6">
          <h3 className="text-center text-4xl font-medium text-black/70">
            OUR PARTNERS
          </h3>

          {/* Updated grid to display 5 logos per row */}
          <div className="items-center justify-center pt-8 grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-9 gap-x-20 gap-y-10">
            {partners.map((p) => (
              <Link
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} (opens in a new tab)`}
                className="group flex items-center justify-center"
              >
                {/* Fixed size for consistent display */}
                <div className="relative h-20 w-[120px] transition-transform duration-300 ease-out group-hover:scale-[1.06]">
                  {p.type === "svg" ? (
                    <BossAudioLogo className="h-full w-full opacity-100 transition-opacity duration-300 group-hover:opacity-100" />
                  ) : (
                    <Image
                      src={p.src}
                      alt={`${p.name} logo`}
                      fill
                      sizes="(max-width: 640px) 200px, 200px"
                      className="object-contain opacity-100 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}