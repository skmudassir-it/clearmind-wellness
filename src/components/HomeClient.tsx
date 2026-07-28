"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShield,
  faGraduationCap,
  faFaceSmile,
  faClipboardCheck,
  faArrowRight,
  faCheck,
  faQuoteLeft,
  faWandMagicSparkles,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { siteConfig, services, testimonials, pricingTiers } from "@/lib/data";

const whyChooseUs = [
  {
    icon: faShield,
    title: "100% Confidential",
    description:
      "Your privacy is our priority. All sessions are protected under strict HIPAA-compliant confidentiality standards.",
  },
  {
    icon: faGraduationCap,
    title: "Licensed Professionals",
    description:
      "Our coaches hold advanced degrees and certifications in clinical psychology, CBT, and mindfulness-based therapies.",
  },
  {
    icon: faFaceSmile,
    title: "Compassionate Approach",
    description:
      "We meet you where you are with empathy, respect, and zero judgment — creating a safe space for your growth.",
  },
  {
    icon: faClipboardCheck,
    title: "Evidence-Based Methods",
    description:
      "Every technique we use is backed by research — CBT, behavioral activation, positive psychology, and more.",
  },
];

const notificationText =
  "✨ Now Accepting New Clients — Free 15-Min Consultation ✨";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      ease: "easeOut" as const,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ease: "easeOut" as const,
      duration: 0.5,
    },
  },
};

export function HomeClient() {
  const autoplayPlugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <>
      {/* ===== Notification Bar ===== */}
      <div className="bg-gradient-to-r from-primary via-secondary to-accent overflow-hidden">
        <div className="animate-marquee whitespace-nowrap py-2.5">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-white px-4">
            {notificationText}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-white px-4">
            {notificationText}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-white px-4">
            {notificationText}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-white px-4">
            {notificationText}
          </span>
        </div>
      </div>

      {/* ===== Hero Section ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#d4e8d0] via-[#e8e0f0] to-[#f0e8d8]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ease: "easeOut" as const, duration: 0.7 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/services" className="inline-flex">
                <Button size="lg" className="text-base px-8 py-3 h-auto">
                  Explore Services
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2 size-4" />
                </Button>
              </Link>
              <Link href="/contact" className="inline-flex">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base px-8 py-3 h-auto"
                >
                  Book a Session
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        {/* Decorative element */}
        <div className="absolute -bottom-16 -right-16 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
      </section>

      {/* ===== Services Preview Section ===== */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ease: "easeOut" as const, duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4">
              Our Services
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Compassionate Support for Every Journey
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Evidence-based mental health coaching tailored to your unique needs
              — because your wellbeing deserves expert care.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.slice(0, 4).map((service) => (
              <motion.div key={service.slug} variants={itemVariants}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block h-full"
                >
                  <article className="glass-card h-full flex flex-col overflow-hidden">
                    {/* Image banner */}
                    <div className="relative h-44 overflow-hidden rounded-t-xl -mx-0 -mt-0">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      {/* Badge overlay */}
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center rounded-full bg-primary/90 px-2.5 py-0.5 text-xs font-medium text-primary-foreground backdrop-blur-sm">
                          {service.badge}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col flex-1 p-5">
                      {/* Icon circle */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
                          <FontAwesomeIcon
                            icon={service.icon}
                            className="size-5"
                          />
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {service.description}
                      </p>

                      {/* Features list */}
                      <ul className="mt-4 space-y-1.5 flex-1">
                        {service.features.slice(0, 3).map((feature, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-muted-foreground"
                          >
                            <FontAwesomeIcon
                              icon={faCheck}
                              className="size-3 text-primary mt-0.5 shrink-0"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-4 border-t border-border/50">
                        <span className="inline-flex items-center text-sm font-medium text-primary group-hover:underline">
                          Learn more
                          <FontAwesomeIcon
                            icon={faArrowRight}
                            className="ml-1.5 size-3"
                          />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== Why Choose Us Section ===== */}
      <section className="py-20 sm:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ease: "easeOut" as const, duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4">
              Why ClearMind
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Why Choose ClearMind Wellness Co.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine clinical expertise with genuine compassion to create
              lasting change in your mental wellbeing journey.
            </p>
            <div className="gradient-divider w-24 mx-auto mt-6" />
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card p-6 text-center"
              >
                <div className="flex items-center justify-center w-14 h-14 mx-auto rounded-full bg-primary/10 text-primary">
                  <FontAwesomeIcon icon={item.icon} className="size-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== Testimonials Carousel ===== */}
      <section className="py-20 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ease: "easeOut" as const, duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4">
              Testimonials
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Real stories from real people who have transformed their lives with
              ClearMind coaching.
            </p>
          </motion.div>

          <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[autoplayPlugin.current]}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={index}
                  className="sm:basis-1/2 lg:basis-1/3"
                >
                  <div className="glass-card p-6 h-full flex flex-col">
                    <FontAwesomeIcon
                      icon={faQuoteLeft}
                      className="size-6 text-primary/30 mb-3"
                    />
                    <blockquote className="flex-1 text-sm text-muted-foreground leading-relaxed italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                    <div className="mt-5 flex items-center gap-3 pt-4 border-t border-border/50">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-muted shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center justify-center gap-2 mt-8">
              <CarouselPrevious className="relative static translate-y-0 left-0" />
              <CarouselNext className="relative static translate-y-0 right-0" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* ===== Pricing Preview Section ===== */}
      <section className="py-20 sm:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ease: "easeOut" as const, duration: 0.6 }}
          >
            <Badge variant="secondary" className="mb-4">
              Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Invest in Your Wellbeing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Flexible plans designed to meet you where you are and grow with
              your needs.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {pricingTiers.map((tier, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative glass-card flex flex-col p-6 ${
                  tier.highlighted ? "ring-2 ring-primary shadow-lg shadow-primary/10" : ""
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground px-4 py-1 text-xs font-semibold">
                      Most Popular
                    </Badge>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {tier.name}
                  </h3>
                  <div className="mt-3 flex items-baseline justify-center gap-0.5">
                    <span className="text-4xl font-extrabold text-foreground">
                      {tier.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {tier.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {tier.description}
                  </p>
                </div>

                <ul className="flex-1 space-y-2.5 mb-6">
                  {tier.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="size-3.5 text-primary mt-0.5 shrink-0"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="inline-flex w-full">
                  <Button
                    variant={tier.highlighted ? "default" : "outline"}
                    className="w-full"
                  >
                    {tier.cta}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#d4e8d0] via-[#e8e0f0] to-[#f0e8d8]">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ ease: "easeOut" as const, duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <FontAwesomeIcon
                icon={faHeart}
                className="size-5 text-primary animate-flash"
              />
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Start Your Journey
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Ready to Take the First Step?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              Your path to mental clarity and emotional wellbeing starts here.
              Book a free 15-minute consultation today.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="inline-flex">
                <Button size="lg" className="text-base px-8 py-3 h-auto">
                  <FontAwesomeIcon icon={faWandMagicSparkles} className="mr-2 size-4" />
                  Book Free Consultation
                </Button>
              </Link>
              <Link href="/services" className="inline-flex">
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base px-8 py-3 h-auto"
                >
                  View All Services
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
      </section>
    </>
  );
}
