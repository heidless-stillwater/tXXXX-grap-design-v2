import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Rocket } from "lucide-react";

export function CtaSection() {
  return (
    <section id="cta" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
            <Rocket className="mx-auto h-12 w-12 text-accent" />
            <h2 className="mt-4 font-headline text-3xl font-extrabold sm:text-4xl">
              Ready to elevate your brand?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/80">
                Don't let your brand get lost in the noise. Let's collaborate to create a powerful, lasting impression. We're here to turn your ideas into a design that not only looks good but performs even better.
            </p>
            <div className="mt-8 flex justify-center">
                <Button asChild size="lg" variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg">
                    <Link href="#contact">Get a Free Consultation</Link>
                </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
