import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah L.",
    title: "CEO, Tech Innovators",
    quote: "Working with Design Forward was a game-changer for our brand. Their creativity and attention to detail resulted in an identity that truly represents our mission. The process was seamless and collaborative.",
    avatar: "https://placehold.co/100x100.png",
  },
  {
    name: "Michael B.",
    title: "Founder, Coffee Co.",
    quote: "The website they designed for us is not only stunning but has also significantly improved our online sales. They are true professionals who understand the intersection of design and business.",
    avatar: "https://placehold.co/100x100.png",
  },
  {
    name: "Emily C.",
    title: "Marketing Director",
    quote: "I can't recommend them enough. The new branding has received incredible feedback from our customers. They listened to our needs and delivered beyond our expectations. An absolute pleasure to work with!",
    avatar: "https://placehold.co/100x100.png",
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-background">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-extrabold text-primary sm:text-4xl md:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We're proud to have partnered with amazing businesses. Here's what they think about our work.
          </p>
        </div>

        <Carousel className="w-full max-w-4xl mx-auto mt-12" opts={{ loop: true }}>
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full shadow-lg">
                    <CardContent className="flex flex-col h-full items-center justify-center p-6 text-center">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={80}
                          height={80}
                          className="rounded-full"
                          data-ai-hint="person portrait"
                        />
                        <p className="mt-6 text-lg font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        <div className="flex justify-center my-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                            ))}
                        </div>
                        <blockquote className="mt-2 text-muted-foreground italic">
                            &ldquo;{testimonial.quote}&rdquo;
                        </blockquote>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
