import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Services — ClearMind Wellness Co.",
  description:
    "Explore our comprehensive mental health coaching services — from anxiety relief and depression support to mindfulness training and life transitions coaching.",
};

const badgeColors: Record<string, string> = {
  "Most Popular": "bg-primary/10 text-primary border-primary/20",
  Compassionate: "bg-pink-50 text-pink-600 border-pink-200",
  Essential: "bg-amber-50 text-amber-600 border-amber-200",
  Transformative: "bg-purple-50 text-purple-600 border-purple-200",
  Foundational: "bg-teal-50 text-teal-600 border-teal-200",
  Empowering: "bg-indigo-50 text-indigo-600 border-indigo-200",
  Connecting: "bg-rose-50 text-rose-600 border-rose-200",
  Gentle: "bg-sky-50 text-sky-600 border-sky-200",
};

export default function ServicesPage() {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            Our Services
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Evidence-based mental health coaching tailored to your unique
            journey. Every service is grounded in compassion, science, and
            real-world results.
          </p>
          <Separator className="gradient-divider w-24 mx-auto mt-8" />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.slug}
                className="glass-card overflow-hidden flex flex-col"
              >
                {/* Image Banner */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>

                <div className="flex flex-col flex-1 p-5 gap-3">
                  {/* Icon Circle */}
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={service.icon}
                        className="text-primary w-4 h-4"
                      />
                    </div>
                    <Badge
                      variant="outline"
                      className={badgeColors[service.badge] ?? ""}
                    >
                      {service.badge}
                    </Badge>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-semibold text-foreground leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="flex-1 space-y-1.5 mt-1">
                    {service.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span className="mt-0.5 w-1 h-1 rounded-full bg-primary/50 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex mt-3"
                  >
                    <Button variant="outline" className="w-full">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
