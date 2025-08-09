"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#ai-tips", label: "AI Pro Tips" },
  { href: "#testimonials", label: "Testimonials" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <Logo className="h-6 w-6 text-primary md:h-[25px] md:w-[25px]" />
            <span className="font-headline text-xl font-bold text-primary md:text-[23px]">
              Design Forward
            </span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[18px] font-medium hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <span className="text-[18px] font-semibold text-primary">1234 567 890</span>
            <Button asChild size="lg" className="text-[18px]">
              <Link href="#contact">Start Here</Link>
            </Button>
          </nav>

          <button
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      
      {isOpen && (
        <div className="absolute w-full bg-background shadow-lg lg:hidden">
          <nav className="flex flex-col items-center gap-6 px-6 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium"
              >
                {link.label}
              </Link>
            ))}
            <span className="text-lg font-semibold text-primary">1234 567 890</span>
            <Button asChild size="lg" className="w-full">
              <Link href="#contact" onClick={() => setIsOpen(false)}>Start Here</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
