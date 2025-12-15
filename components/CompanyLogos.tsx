"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const LOGOS = [
  "Linear",
  "Dropbox",
  "Samsung",
  "Loom",
  "Vercel",
  "Intercom",
  "Notion",
  "Figma",
];

export default function CompanyLogos() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create clone of logos for seamless loop
      if (marqueeRef.current) {
        const content = marqueeRef.current.innerHTML;
        marqueeRef.current.innerHTML += content + content; // Triple it for safety

        gsap.to(marqueeRef.current, {
          xPercent: -50,
          ease: "none",
          duration: 30, // Adjust speed
          repeat: -1,
        });
      }
    }, marqueeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-12 bg-white overflow-hidden border-b border-gray-100">
      <div className="container-custom text-center mb-8">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
          Powering documentation for modern teams
        </p>
      </div>

      <div className="relative w-full overflow-hidden mask-fade-sides">
        {/* Mask for fading edges */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10" />

        <div
          ref={marqueeRef}
          className="flex items-center gap-16 whitespace-nowrap px-4"
        >
          {LOGOS.map((logo, i) => (
            <span
              key={i}
              className="text-2xl font-bold text-gray-300 hover:text-gray-500 transition-colors cursor-default"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
