"use client";
import Image from "next/image";

/* Single fixed decorative element — right edge, stays in place while scrolling */
export default function FixedDecor() {
  return (
    <div
      className="fixed pointer-events-none z-0"
      style={{
        right: "-60px",
        top: "50%",
        transform: "translateY(-50%)",
        width: 280,
        height: 280,
        opacity: 0.12,
        animation: "spin-slow 40s linear infinite",
        WebkitMaskImage:
          "radial-gradient(ellipse 60% 60% at 40% 50%, black 20%, rgba(0,0,0,0.5) 50%, transparent 72%)",
        maskImage:
          "radial-gradient(ellipse 60% 60% at 40% 50%, black 20%, rgba(0,0,0,0.5) 50%, transparent 72%)",
      }}
    >
      <Image src="/planet-green.png" alt="" fill className="object-contain" />
    </div>
  );
}
