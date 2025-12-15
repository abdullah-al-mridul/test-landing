"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight, Code, FileText, Share2 } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial Reveal
      const tl = gsap.timeline();

      tl.from(heroTextRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })
        .from(
          subTextRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .from(
          ctaRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        );

      // Floating Animations
      floatRefs.current.forEach((el, i) => {
        if (el) {
          gsap.to(el, {
            y: "random(-20, 20)",
            rotate: "random(-10, 10)",
            duration: "random(2, 4)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.2,
          });
        }
      });

      // Mouse Parallax
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 20;
        const yPos = (clientY / window.innerHeight - 0.5) * 20;

        gsap.to(floatRefs.current, {
          x: xPos,
          y: yPos,
          duration: 1,
          ease: "power2.out",
          stagger: 0.1,
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !floatRefs.current.includes(el)) {
      floatRefs.current.push(el);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white to-blue-50/50 pt-20"
    >
      {/* Decorative Background Blobs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl opacity-50 border border-accent/20" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />

      {/* Floating Elements (Mocking ReadMe's isometric graphics) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top Left - Code Block */}
        <div
          ref={addToRefs}
          className="absolute top-1/4 left-[10%] p-4 bg-white rounded-2xl shadow-xl border border-gray-100 rotate-[-6deg]"
        >
          <div className="flex gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="space-y-2">
            <div className="w-32 h-2 bg-gray-200 rounded" />
            <div className="w-24 h-2 bg-gray-200 rounded" />
            <div className="w-28 h-2 bg-gray-200 rounded" />
          </div>
          <Code className="absolute -bottom-6 -right-6 text-primary w-12 h-12 bg-white rounded-full p-2 shadow-lg" />
        </div>

        {/* Bottom Right - Doc Icon */}
        <div
          ref={addToRefs}
          className="absolute bottom-1/4 right-[10%] p-6 bg-white rounded-2xl shadow-xl border border-gray-100 rotate-[12deg]"
        >
          <FileText className="w-12 h-12 text-accent" />
          <div className="w-8 h-8 bg-blue-500 rounded-full absolute -top-4 -left-4 border-4 border-white" />
        </div>

        {/* Top Right - API Key */}
        <div
          ref={addToRefs}
          className="absolute top-1/3 right-[15%] px-4 py-2 bg-gray-900 rounded-lg shadow-lg rotate-[4deg]"
        >
          <div className="text-xs font-mono text-green-400">
            api_key: "sk_live..."
          </div>
        </div>

        {/* Bottom Left - Share */}
        <div
          ref={addToRefs}
          className="absolute bottom-1/3 left-[15%] p-3 bg-white rounded-xl shadow-lg rotate-[-8deg] flex items-center gap-2"
        >
          <Share2 className="w-5 h-5 text-gray-500" />
          <span className="text-xs font-bold text-gray-600">Share Docs</span>
        </div>
      </div>

      <div className="container-custom relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 text-primary text-xs font-bold uppercase tracking-wide mb-6 border border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          New Feature: Owl Updates
        </div>

        <h1
          ref={heroTextRef}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-6"
        >
          Turn your API into a <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
            developer hub
          </span>
          .
        </h1>

        <p
          ref={subTextRef}
          className="text-xl md:text-2xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          ReadMe makes it easy to build a developer hub that your users will
          actually love. personalized, interactive, and always up-to-date.
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="px-8 py-4 bg-primary text-white text-lg font-bold rounded-lg shadow-xl shadow-blue-500/20 hover:shadow-2xl hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center gap-2 group">
            Get Started Free
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 bg-white text-gray-700 border border-gray-200 text-lg font-bold rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all">
            Request Demo
          </button>
        </div>

        <div className="mt-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <p className="text-sm font-semibold text-gray-400 mb-4 tracking-wider uppercase">
            Trusted by thousands of startups & enterprises
          </p>
          {/* Simple Placeholders for logos */}
          <div className="flex gap-8 justify-center items-center flex-wrap">
            <div className="h-8 w-24 bg-gray-300 rounded animate-pulse" />
            <div className="h-6 w-20 bg-gray-300 rounded animate-pulse" />
            <div className="h-10 w-28 bg-gray-300 rounded animate-pulse" />
            <div className="h-7 w-24 bg-gray-300 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
