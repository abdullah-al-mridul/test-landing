"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import clsx from "clsx";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/90 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-5"
      )}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:rotate-12 transition-transform">
            R
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            readme
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center gap-1"
          >
            Product <ChevronDown size={14} />
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
          >
            Customers
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
          >
            Docs
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
          >
            Blog
          </Link>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
          >
            Login
          </Link>
          <Link
            href="#"
            className="text-sm font-semibold text-white bg-primary px-4 py-2 rounded-lg hover:bg-blue-700 hover:-translate-y-0.5 transition-all shadow-md hover:shadow-lg"
          >
            Start for free
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-600">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
}
