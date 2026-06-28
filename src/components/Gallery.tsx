import Image from "next/image";
import FadeIn from "./FadeIn";

const galleryImages = [
  {
    src: "/images/expanded-home-hero.png",
    alt: "Expandable home exterior at dusk",
    wide: true,
  },
  {
    src: "/images/interior-living.png",
    alt: "Open-plan living interior",
    wide: false,
  },
  {
    src: "/images/interior-kitchen.png",
    alt: "Modern kitchen finishes",
    wide: false,
  },
  {
    src: "/images/expanded-home-evening.png",
    alt: "Home on rural property",
    wide: true,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-charcoal py-24 md:py-32">
      <div className="section-container">
        <FadeIn className="mb-14 text-center">
          <p className="section-eyebrow">Gallery</p>
          <h2 className="mt-3 text-3xl font-light tracking-tight text-white md:text-4xl">
            Crafted spaces, ready to live in
          </h2>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2">
          {galleryImages.map((image, index) => (
            <FadeIn
              key={image.src + index}
              delay={index * 0.08}
              className={image.wide ? "sm:col-span-2" : ""}
            >
              <div
                className={`group relative overflow-hidden premium-border ${
                  image.wide ? "aspect-[21/9]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes={image.wide ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                />
                <div className="absolute inset-0 bg-charcoal/10 transition-colors duration-500 group-hover:bg-transparent" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
