"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Check } from "lucide-react";

interface FeatureProps {
  title: string;
  description: string;
  imageColor: string;
  reversed?: boolean;
}

function FeatureBlock({
  title,
  description,
  imageColor,
  reversed,
}: FeatureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
          end: "bottom 80%",
          toggleActions: "play none none reverse",
          // markers: true,
        },
      });

      tl.from(textRef.current, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      }).from(
        imageRef.current,
        {
          x: reversed ? -50 : 50,
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6"
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reversed]);

  return (
    <div
      ref={containerRef}
      className={`flex flex-col md:flex-row items-center gap-12 py-20 ${
        reversed ? "md:flex-row-reverse" : ""
      }`}
    >
      <div ref={textRef} className="flex-1 space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          {title}
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed">{description}</p>
        <ul className="space-y-3 mt-4">
          {[
            "Easy Customization",
            "Markdown Support",
            "Interactive API Explorer",
          ].map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-gray-700 font-medium"
            >
              <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                <Check size={12} />
              </div>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div ref={imageRef} className="flex-1 w-full relative">
        <div
          className={`aspect-[4/3] rounded-2xl shadow-2xl ${imageColor} bg-opacity-20 flex items-center justify-center group overflow-hidden`}
        >
          <div className="w-3/4 h-3/4 bg-white rounded-lg shadow-inner flex flex-col p-4 border border-gray-100 transition-transform group-hover:scale-105 duration-500">
            <div className="flex gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-gray-300" />
              <div className="w-2 h-2 rounded-full bg-gray-300" />
            </div>
            <div className="space-y-2">
              <div className="w-full h-2 bg-gray-100 rounded" />
              <div className="w-2/3 h-2 bg-gray-100 rounded" />
              <div className="w-1/2 h-2 bg-gray-100 rounded" />
            </div>
            <div className="mt-8 p-4 bg-gray-50 rounded border border-dashed border-gray-200 text-center text-xs text-gray-400">
              Interactive Content Area
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeatureSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom space-y-20">
        <FeatureBlock
          title="Beautiful Documentation"
          description="Create documentation that your users will actually enjoy reading. customizable themes, built-in search, and a layout that focuses on readability."
          imageColor="bg-blue-500"
        />
        <FeatureBlock
          title="Interactive API Reference"
          description="Let your users test your API endpoints directly from the documentation. No need for Postman or curl commands."
          imageColor="bg-purple-500"
          reversed
        />
        <FeatureBlock
          title="Community Engagement"
          description="Enable comments, suggested edits, and user feedback to keep your documentation fresh and accurate."
          imageColor="bg-accent"
        />
      </div>
    </section>
  );
}
