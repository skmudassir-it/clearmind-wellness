import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompass } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center min-h-screen bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-lg mx-auto px-4 text-center py-20">
        {/* Big 404 */}
        <p className="text-8xl sm:text-9xl font-black text-primary/20 select-none">
          404
        </p>

        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto -mt-8 mb-6">
          <FontAwesomeIcon
            icon={faCompass}
            className="text-primary w-7 h-7"
          />
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
          Page Not Found
        </h1>

        <p className="text-muted-foreground leading-relaxed mb-8">
          Sometimes the path to wellness takes an unexpected turn. The page
          you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="inline-flex">
            <Button>Back Home</Button>
          </Link>
          <Link href="/services" className="inline-flex">
            <Button variant="outline">Explore Services</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
