"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { gsap } from "gsap";

const TESTIMONIALS = [
  {
    quote:
      "ReadMe has completely transformed how we do developer documentation. It's not just a tool, it's a competitive advantage.",
    author: "Jane Doe",
    role: "CTO at TechCorp",
    logo: "Linear",
  },
  {
    quote:
      "The ability to customize everything and sync directly from our OpenAPI spec saved us hundreds of engineering hours.",
    author: "John Smith",
    role: "Lead Engineer at DataFlow",
    logo: "Stripe",
  },
  {
    quote:
      "Our developer experience score went up by 40% after switching to ReadMe. The interactive API explorer is a game changer.",
    author: "Alice Johnson",
    role: "Product Manager at CloudScale",
    logo: "Vercel",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const next = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      x: -20,
      duration: 0.2,
      onComplete: () => {
        setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
        gsap.fromTo(
          containerRef.current,
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.3 }
        );
      },
    });
  };

  const prev = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      x: 20,
      duration: 0.2,
      onComplete: () => {
        setCurrent(
          (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
        );
        gsap.fromTo(
          containerRef.current,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.3 }
        );
      },
    });
  };

  return (
    <section className="py-24 bg-blue-50">
      <div className="container-custom max-w-4xl text-center">
        <div className="mb-12 flex justify-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-primary">
            <Quote size={32} />
          </div>
        </div>

        <div
          ref={containerRef}
          className="min-h-[200px] flex flex-col items-center justify-center"
        >
          <h3 className="text-2xl md:text-4xl font-medium text-gray-900 leading-snug mb-8">
            "{TESTIMONIALS[current].quote}"
          </h3>
          <div className="flex flex-col items-center gap-2">
            <p className="font-bold text-lg text-gray-900">
              {TESTIMONIALS[current].author}
            </p>
            <p className="text-gray-500">{TESTIMONIALS[current].role}</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 mt-12">
          <button
            onClick={prev}
            className="p-3 rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-primary transition-colors"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? "bg-primary w-6" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="p-3 rounded-full border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 hover:text-primary transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
