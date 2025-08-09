import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="bg-card">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-extrabold text-primary sm:text-4xl md:text-5xl">
              Let&apos;s Create Something Amazing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Have a project in mind or just want to say hello? We&apos;d love to hear from you. Fill out the form below or reach out to us through our contact details.
            </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="space-y-6">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-primary"/>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Phone</h3>
                        <p className="text-muted-foreground">1234 567 890</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-primary"/>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Email</h3>
                        <p className="text-muted-foreground">test@test.com</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-primary"/>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Address</h3>
                        <p className="text-muted-foreground">Woodberry Down, London N4 2TG</p>
                    </div>
                </div>
                <div className="aspect-video w-full overflow-hidden rounded-lg border">
                    <img src="https://placehold.co/600x400.png" alt="Map" className="h-full w-full object-cover" data-ai-hint="london map" />
                </div>
            </div>
            <div className="rounded-lg border bg-background p-8 shadow-lg">
                <form className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" placeholder="John Doe" type="text" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" placeholder="john.doe@example.com" type="email" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" placeholder="Tell us about your project..." rows={6} />
                    </div>
                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90" size="lg">
                        Send Message
                    </Button>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
}
