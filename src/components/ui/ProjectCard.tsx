"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { Project } from "@/types/service";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-dark"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/35 to-transparent transition-opacity duration-300 group-hover:from-dark/95" />

        <div className="absolute left-4 top-4">
          <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
            {project.category}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <div className="mb-1.5 flex items-center gap-1.5 text-xs text-brand-light">
            <MapPin className="h-3.5 w-3.5" />
            <span>{project.location}</span>
          </div>
          <h3 className="font-serif text-xl font-semibold leading-snug">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75">
            {project.summary}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
