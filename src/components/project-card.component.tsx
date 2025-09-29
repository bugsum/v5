import Image from "next/image";
import React from "react";
import type { Project } from "~/lib/types";

type Props = { project: Project };

export const ProjectCard: React.FC<Props> = ({ project }) => {
  return (
    <div className="group border-border bg-card flex flex-col overflow-hidden rounded-xl border shadow-sm transition-all hover:shadow-lg">
      <div className="relative">
        <Image
          src={project.image}
          alt={project.title}
          width={2048}
          height={1024}
          className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-foreground text-lg font-bold">{project.title}</h3>
        <p className="text-muted-foreground mt-2 flex-1 text-sm">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="bg-primary/10 text-primary inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="border-border bg-muted flex gap-2 border-t p-4">
        <button className="bg-primary h-10 flex-1 rounded-lg px-4 text-sm font-bold text-white transition-opacity hover:opacity-90">
          Live Demo
        </button>
        <button className="bg-muted-foreground/20 text-foreground hover:bg-muted-foreground/30 h-10 flex-1 rounded-lg px-4 text-sm font-bold">
          View Code
        </button>
      </div>
    </div>
  );
};
