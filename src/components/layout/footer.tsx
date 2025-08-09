import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-headline text-lg font-bold text-primary">About Us</h3>
            <p className="mt-4 text-sm">
              Design Forward is a creative studio dedicated to building stunning and effective visual identities for brands that want to stand out.
            </p>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold text-primary">Contact Info</h3>
            <div className="mt-4 space-y-2 text-sm">
              <p>Woodberry Down, London N4 2TG</p>
              <p>test@test.com</p>
              <p>1234 567 890</p>
              <Link href="#" className="block hover:underline">Legal</Link>
            </div>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold text-primary">Quick Links</h3>
            <nav className="mt-4 flex flex-col space-y-2 text-sm">
              <Link href="#about" className="hover:underline">About</Link>
              <Link href="#services" className="hover:underline">Services</Link>
              <Link href="#testimonials" className="hover:underline">Testimonials</Link>
              <Link href="#contact" className="hover:underline">Contact</Link>
            </nav>
          </div>

          <div>
            <h3 className="font-headline text-lg font-bold text-primary">Stay Updated</h3>
            <p className="mt-4 text-sm">Subscribe to our newsletter for the latest design trends and tips.</p>
            <div className="mt-4 flex">
              <Input type="email" placeholder="Enter your email" className="rounded-r-none" />
              <Button type="submit" className="rounded-l-none bg-accent hover:bg-accent/90">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col items-center justify-between sm:flex-row">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="text-sm">
              &copy; {currentYear} Design Forward. All rights reserved.
            </span>
          </div>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link href="#" aria-label="Twitter"><Twitter className="h-6 w-6 hover:text-primary transition-colors" /></Link>
            <Link href="#" aria-label="Facebook"><Facebook className="h-6 w-6 hover:text-primary transition-colors" /></Link>
            <Link href="#" aria-label="LinkedIn"><Linkedin className="h-6 w-6 hover:text-primary transition-colors" /></Link>
            <Link href="#" aria-label="Instagram"><Instagram className="h-6 w-6 hover:text-primary transition-colors" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
