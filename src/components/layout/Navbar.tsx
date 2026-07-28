"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faBars } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/data";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="glass-nav sticky top-0 z-50 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo + Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 shrink-0"
          aria-label="ClearMind Wellness Co. — Home"
        >
          <Image
            src="/logo.svg"
            alt="ClearMind Wellness Co. Logo"
            width={36}
            height={36}
            className="h-9 w-auto"
          />
          <span className="text-lg font-semibold tracking-tight text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <FontAwesomeIcon icon={faPhone} className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{siteConfig.phone}</span>
          </Link>
          <Link href="/contact" className="inline-flex">
            <Button>Book a Session</Button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <FontAwesomeIcon icon={faBars} className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] sm:w-[320px]">
            <SheetHeader>
              <SheetTitle>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2"
                  onClick={handleNavClick}
                >
                  <Image
                    src="/logo.svg"
                    alt="ClearMind Wellness Co. Logo"
                    width={28}
                    height={28}
                    className="h-7 w-auto"
                  />
                  <span className="text-base font-semibold">
                    {siteConfig.name}
                  </span>
                </Link>
              </SheetTitle>
            </SheetHeader>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col gap-0.5 px-4" aria-label="Mobile navigation">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="inline-flex rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile CTA */}
            <div className="mt-auto flex flex-col gap-3 border-t border-border px-4 pt-4">
              <Link
                href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <FontAwesomeIcon icon={faPhone} className="h-4 w-4 text-primary" />
                {siteConfig.phone}
              </Link>
              <Link href="/contact" className="inline-flex" onClick={handleNavClick}>
                <Button className="w-full justify-center">Book a Session</Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
