
"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Star, Shield, Zap } from "lucide-react";
import Image from "next/image";

export function Sections() {
  const fleet = [
    { name: "Range Rover Sport", type: "Luxury SUV", price: "$299", image: "https://picsum.photos/seed/rr/800/600" },
    { name: "Mercedes C-Class", type: "Executive Sedan", price: "$199", image: "https://picsum.photos/seed/mc/800/600" },
    { name: "Porsche 911", type: "Sports Coupe", price: "$499", image: "https://picsum.photos/seed/p9/800/600" },
  ];

  const benefits = [
    { title: "Best Price Guaranteed", desc: "Premium luxury at competitive daily rates.", icon: <Zap className="h-6 w-6" /> },
    { title: "Fully Insured", desc: "Comprehensive coverage for peace of mind.", icon: <Shield className="h-6 w-6" /> },
    { title: "24/7 VIP Support", desc: "Always here for your requests.", icon: <CheckCircle className="h-6 w-6" /> },
  ];

  return (
    <div className="relative z-10 bg-background">
      {/* Why Choose Us */}
      <section id="about" className="py-24 border-b">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {benefits.map((b, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                  {b.icon}
                </div>
                <h3 className="text-xl font-headline font-bold">{b.title}</h3>
                <p className="text-muted-foreground">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="fleet" className="py-24 border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <Badge className="mb-4">Our Fleet</Badge>
              <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter">THE PREMIER COLLECTION</h2>
            </div>
            <Button size="lg" className="rounded-full">VIEW FULL FLEET</Button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {fleet.map((car, i) => (
              <Card key={i} className="overflow-hidden group border-none bg-secondary/50">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="luxury car"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-headline font-bold">{car.name}</h3>
                      <p className="text-sm text-muted-foreground">{car.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-primary font-bold text-xl">{car.price}</p>
                      <p className="text-xs text-muted-foreground">/ Day</p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-all">RENT NOW</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-6 text-center">
          <Badge className="mb-4">Testimonials</Badge>
          <h2 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter mb-16 uppercase">What Our Clients Say</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="p-8 rounded-3xl bg-background border flex flex-col items-center text-center space-y-6">
                <div className="flex gap-1 text-primary">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-lg italic text-muted-foreground">
                  "The service was impeccable. From the moment I booked the Range Rover Sport to the drop-off, Atlas Drive handled everything with pure professionalism. Highly recommended."
                </p>
                <div>
                  <h4 className="font-headline font-bold">ALEXANDER DUMAS</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Business Travel</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 border-b">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-headline font-bold tracking-tighter mb-12 text-center uppercase">Common Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What documents do I need?</AccordionTrigger>
              <AccordionContent>
                You need a valid driver's license held for at least 2 years, a passport or ID, and a credit card in the driver's name for the security deposit.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is there a mileage limit?</AccordionTrigger>
              <AccordionContent>
                Our standard rentals include 250 miles per day. Unlimited mileage packages are available for select premium models.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Can I drop off at a different location?</AccordionTrigger>
              <AccordionContent>
                Yes, one-way rentals are possible within the country for an additional convenience fee. Please contact our support team for details.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center space-y-8">
          <h2 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter uppercase leading-none">READY FOR THE ROAD?</h2>
          <p className="text-xl max-w-2xl mx-auto opacity-90">Book your luxury experience today and drive the car of your dreams.</p>
          <Button size="lg" variant="secondary" className="rounded-full h-16 px-12 text-lg font-bold">RENT YOUR CAR NOW</Button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2 space-y-6">
              <h3 className="text-2xl font-headline font-bold">ATLAS DRIVE</h3>
              <p className="text-muted-foreground max-w-sm">Premium car rental service offering luxury and comfort for every journey. Discover a new standard of mobility.</p>
              <div className="flex gap-4">
                {/* Social Icons Placeholder */}
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-white cursor-pointer transition-colors"><Zap className="h-4 w-4" /></div>
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-white cursor-pointer transition-colors"><Zap className="h-4 w-4" /></div>
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-white cursor-pointer transition-colors"><Zap className="h-4 w-4" /></div>
              </div>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-6">QUICK LINKS</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
                <li><a href="#fleet" className="hover:text-primary transition-colors">Fleet</a></li>
                <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#reviews" className="hover:text-primary transition-colors">Testimonials</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-bold mb-6">CONTACT</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li>123 Luxury Lane, Beverly Hills, CA</li>
                <li>+1 (555) 123-4567</li>
                <li>concierge@atlasdrive.com</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground uppercase tracking-widest">
            <p>&copy; 2024 ATLAS DRIVE. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
