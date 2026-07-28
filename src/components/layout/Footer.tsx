import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faMapMarkerAlt,
  faEnvelope,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import { Separator } from "@/components/ui/separator";
import { siteConfig, services } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      {/* Top gradient divider */}
      <div className="gradient-divider w-full" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Branding Column */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="ClearMind Wellness Co. — Home"
            >
              <Image
                src="/logo.svg"
                alt="ClearMind Wellness Co. Logo"
                width={32}
                height={32}
                className="h-8 w-auto"
              />
              <span className="text-lg font-semibold tracking-tight text-foreground">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {siteConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer quick links">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Our Services
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer services">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="inline-flex text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {service.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in Touch
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
              <li>
                <Link
                  href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-primary"
                >
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                  />
                  <span>{siteConfig.phone}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-primary"
                >
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                  />
                  <span>{siteConfig.email}</span>
                </Link>
              </li>
              <li>
                <span className="inline-flex items-start gap-2.5">
                  <FontAwesomeIcon
                    icon={faMapMarkerAlt}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                  />
                  <span>{siteConfig.address}</span>
                </span>
              </li>
              <li>
                <span className="inline-flex items-start gap-2.5">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                  />
                  <span>{siteConfig.hours}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <Separator />
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link
              href="/privacy"
              className="transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-primary"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
