import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} — ClearMind Wellness Co.`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedServices = services
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <main className="flex-1">
      {/* Hero Image Banner */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <FontAwesomeIcon
                icon={service.icon}
                className="text-primary w-5 h-5"
              />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {service.title}
              </h1>
              <Badge variant="secondary" className="mt-1">
                {service.badge}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              About This Service
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {service.description}
            </p>

            <Separator className="gradient-divider w-16 my-6" />

            {/* Features */}
            <h3 className="text-lg font-semibold text-foreground mb-4">
              What You&apos;ll Learn
            </h3>
            <ul className="space-y-3">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="text-primary w-3 h-3"
                    />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Section */}
          <div className="glass-card p-6 sm:p-8 mt-8 text-center">
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Take the first step toward better mental wellness. Schedule a free
              consultation to discuss how we can help.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="inline-flex">
                <Button>Book a Free Consultation</Button>
              </Link>
              <Link href="/pricing" className="inline-flex">
                <Button variant="outline">View Pricing</Button>
              </Link>
            </div>
          </div>

          {/* Related Services */}
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Explore Related Services
            </h2>
            <div className="grid gap-6 sm:grid-cols-3">
              {relatedServices.map((related) => (
                <Link
                  key={related.slug}
                  href={`/services/${related.slug}`}
                  className="glass-card overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={related.image}
                      alt={related.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                  <div className="p-4 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FontAwesomeIcon
                        icon={related.icon}
                        className="text-primary w-3.5 h-3.5"
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {related.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
