import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-40 lg:pb-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="max-w-md text-center lg:text-left mx-auto lg:mx-0">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight text-primary sm:text-5xl md:text-6xl">
              Design That Drives <span className="text-accent">Growth</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              We build beautiful, high-performance websites and brand identities that captivate your audience and grow your business.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6 lg:justify-start">
              <Button asChild size="lg">
                <Link href="#services">Our Services</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#contact">
                  Start Here <span aria-hidden="true" className="ml-1">→</span>
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <Image 
              src="https://placehold.co/700x500.png"
              alt="Abstract design work"
              width={700}
              height={500}
              className="rounded-lg shadow-2xl"
              priority
              data-ai-hint="abstract design"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
