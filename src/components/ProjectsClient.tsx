"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import type { ProjectItem } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface ProjectsClientProps {
  projects: ProjectItem[];
}

const categoryColors: Record<string, string> = {
  "Anxiety Relief": "bg-primary/10 text-primary border-primary/20",
  "Grief Support": "bg-sky-50 text-sky-600 border-sky-200",
  "Stress Management": "bg-amber-50 text-amber-600 border-amber-200",
  "Self-Esteem": "bg-indigo-50 text-indigo-600 border-indigo-200",
  "Life Transitions": "bg-purple-50 text-purple-600 border-purple-200",
  Mindfulness: "bg-teal-50 text-teal-600 border-teal-200",
};

export default function ProjectsClient({ projects }: ProjectsClientProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  return (
    <div>
      {/* Tabs */}
      <Tabs
        value={activeCategory}
        onValueChange={(v: string | null) => setActiveCategory(v || "All")}
      >
        <TabsList className="mx-auto mb-10">
          {categories.map((cat) => (
            <TabsTrigger key={cat} value={cat}>
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat} value={cat}>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.title}
                  className="glass-card overflow-hidden flex flex-col"
                >
                  {/* Image Banner */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  </div>

                  <div className="flex flex-col flex-1 p-5 gap-3">
                    {/* Category Badge */}
                    <Badge
                      variant="outline"
                      className={categoryColors[project.category] ?? ""}
                    >
                      {project.category}
                    </Badge>

                    {/* Title & Description */}
                    <h3 className="text-lg font-semibold text-foreground leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    {/* Result Highlight */}
                    <div className="mt-auto pt-4 border-t border-border/50">
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
                        Result
                      </p>
                      <p className="text-sm font-medium text-primary">
                        {project.result}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
