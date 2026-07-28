import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faStar, faShield } from "@fortawesome/free-solid-svg-icons";
import { siteConfig, team } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "About — ClearMind Wellness Co.",
  description:
    "Meet the ClearMind Wellness Co. team — licensed mental health coaches dedicated to helping you achieve clarity, resilience, and emotional wellbeing.",
};

const values = [
  {
    icon: faHeart,
    title: "Compassion First",
    description:
      "Every interaction begins with empathy. We create a safe, non-judgmental space where you feel truly heard, valued, and understood.",
  },
  {
    icon: faStar,
    title: "Excellence in Care",
    description:
      "We stay at the forefront of mental health research, using evidence-based methods that deliver measurable, lasting results.",
  },
  {
    icon: faShield,
    title: "Trust & Integrity",
    description:
      "Your privacy and wellbeing are sacred. We uphold the highest ethical standards and maintain absolute confidentiality in every session.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            About Us
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            We&apos;re a team of dedicated mental health professionals on a
            mission to make compassionate, evidence-based coaching accessible
            to everyone.
          </p>
          <Separator className="gradient-divider w-24 mx-auto mt-8" />
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 sm:p-10 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Our Story
            </h2>
            <Separator className="gradient-divider w-16 mb-6" />
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                ClearMind Wellness Co. was founded in 2018 by Dr. Sarah Chen, a
                licensed clinical psychologist who saw a gap in the mental health
                landscape. Too many people were falling through the cracks —
                they didn&apos;t need clinical therapy, but they needed more
                than self-help books and apps.
              </p>
              <p>
                What started as a solo practice in a small Portland office has
                grown into a thriving wellness community. Today, our team of
                four coaches brings together decades of combined experience
                across multiple disciplines: clinical psychology, life coaching,
                mindfulness instruction, trauma-informed care, and relationship
                counseling.
              </p>
              <p>
                We believe that mental wellness isn&apos;t just about
                eliminating symptoms — it&apos;s about building a life of
                meaning, connection, and resilience. Every client we serve gets
                a personalized, action-oriented plan designed to create lasting
                change.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 sm:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Our Mission &amp; Values
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Everything we do is guided by three core principles that put your
              wellbeing at the center.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="glass-card p-6 sm:p-8 text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon
                    icon={value.icon}
                    className="text-primary w-6 h-6"
                  />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Four dedicated professionals committed to your mental wellness
              journey.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="glass-card overflow-hidden flex flex-col"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-2">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8">
            Let&apos;s work together to build the life you deserve. Book a free
            consultation and take the first step today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/contact" className="inline-flex">
              <Button size="lg">Get Started Today</Button>
            </Link>
            <Link href="/services" className="inline-flex">
              <Button variant="outline" size="lg">
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
