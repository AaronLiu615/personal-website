import type { Metadata } from "next";
import FlipCard from "@/components/FlipCard";

export const metadata: Metadata = {
  title: "Photography — Aaron Liu",
  description: "A collection of photographs",
};

const photos = [
  {
    src: "/photos/flowers.jpg",
    alt: "Flowers",
    caption: "Click to flip back.",
    width: 800,
    height: 600,
  },
];

export default function PhotographyPage() {
  return (
    <div className="pt-8">
      <h1 className="text-xl font-semibold mb-2" style={{ color: "var(--fg)" }}>
        Photography
      </h1>
      <p className="text-sm mb-10" style={{ color: "var(--fg-muted)" }}>
        A collection of moments. Click a photo to learn more.
      </p>

      <div
        style={{ columnGap: "0.75rem" }}
        className="columns-2 sm:columns-3"
      >
        {photos.map((photo, i) => (
          <div
            key={i}
            style={{ breakInside: "avoid", marginBottom: "0.75rem" }}
          >
            <FlipCard {...photo} />
          </div>
        ))}
      </div>
    </div>
  );
}
