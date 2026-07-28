import type { Metadata } from "next";
import { projects } from "@/lib/data";
import ProjectsClient from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects — ClearMind Wellness Co.",
  description:
    "Real stories of transformation. Explore how ClearMind Wellness Co. has helped clients overcome anxiety, burnout, grief, and more.",
};

export default function ProjectsPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="py-20 sm:py-24 bg-gradient-to-b from-muted/50 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            Client Success Stories
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Real transformations from real people. Each story represents a
            unique journey toward mental clarity and emotional wellbeing.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsClient projects={projects} />
        </div>
      </section>
    </main>
  );
}
