import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Palette, ScreenShare, Briefcase } from "lucide-react";

const services = [
  {
    icon: <Palette className="w-10 h-10 text-accent" />,
    title: "Branding & Identity",
    description: "We craft memorable brands that tell your story. From logos to complete brand guidelines, we build an identity that resonates with your audience."
  },
  {
    icon: <ScreenShare className="w-10 h-10 text-accent" />,
    title: "Web & UI/UX Design",
    description: "Our user-centric approach ensures your website is not only beautiful but also intuitive and conversion-focused. We design seamless digital experiences."
  },
  {
    icon: <Briefcase className="w-10 h-10 text-accent" />,
    title: "Design Coaching",
    description: "Level up your design skills with personalized one-on-one coaching sessions. We help you overcome creative blocks and master design principles."
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="bg-background">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-extrabold text-primary sm:text-4xl md:text-5xl">
              Our Creative Services
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We offer a comprehensive suite of design services to meet your business needs, from establishing your brand to coaching your team.
            </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="text-center shadow-lg hover:shadow-2xl transition-shadow duration-300">
              <CardHeader className="items-center">
                <div className="bg-accent/10 p-4 rounded-full">
                    {service.icon}
                </div>
                <CardTitle className="mt-4 font-headline text-xl">{service.title}</CardTitle>
                <CardDescription className="pt-2 text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
