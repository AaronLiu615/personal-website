"use client";

import { useState } from "react";
import Image from "next/image";

interface FlipCardProps {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export default function FlipCard({ src, alt, caption, width, height }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped((f) => !f)}
      style={{
        perspective: "1000px",
        cursor: "pointer",
        width: "100%",
        aspectRatio: `${width} / ${height}`,
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.5s ease",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            borderRadius: "4px",
            overflow: "hidden",
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            style={{ objectFit: "cover" }}
            sizes="(min-width: 640px) 33vw, 50vw"
          />
        </div>

        {/* Back */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            borderRadius: "4px",
            background: "var(--bg-subtle)",
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
        >
          <p
            style={{
              color: "var(--fg-muted)",
              fontSize: "0.875rem",
              lineHeight: "1.6",
              textAlign: "center",
            }}
          >
            {caption}
          </p>
        </div>
      </div>
    </div>
  );
}
