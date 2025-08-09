import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Award, Target, Users } from "lucide-react";

const stats = [
    { icon: <Award className="w-8 h-8 text-primary"/>, value: "10+", label: "Years of Experience" },
    { icon: <Users className="w-8 h-8 text-primary"/>, value: "150+", label: "Happy Clients" },
    { icon: <Target className="w-8 h-8 text-primary"/>, value: "300+", label: "Projects Completed" },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h2 className="font-headline text-3xl font-extrabold text-primary sm:text-4xl md:text-5xl">
              Crafting Digital Experiences That Inspire
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              We are a passionate team of designers and strategists at Design Forward, committed to transforming your vision into a reality. With a decade of experience in the industry, we specialize in creating memorable brands, intuitive websites, and user-centric interfaces that not only look beautiful but also drive results.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
              Our philosophy is simple: great design is a conversation, not a monologue. We collaborate closely with our clients to understand their unique challenges and goals, ensuring every design decision is purposeful and effective.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                <Link href="#contact">Let&apos;s build together</Link>
              </Button>
            </div>
          </div>
          <div className="order-1 lg:order-2 space-y-8">
            <Image
              src="https://placehold.co/600x600.png"
              alt="Design Forward team"
              width={600}
              height={600}
              className="rounded-lg shadow-2xl"
              data-ai-hint="designer portrait"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                {stats.map((stat) => (
                    <div key={stat.label} className="p-4 rounded-lg">
                        <div className="flex justify-center items-center">{stat.icon}</div>
                        <p className="mt-2 text-3xl font-bold font-headline text-primary">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
