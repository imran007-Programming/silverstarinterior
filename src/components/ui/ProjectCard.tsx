"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/types/service";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const href = project.slug ? `/portfolio/${project.slug}` : "/portfolio";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-dark"
    >
      <Link
        href={href}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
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

          <span
            aria-hidden="true"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-dark/60 text-brand-light backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-brand group-hover:bg-brand group-hover:text-primary"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs text-brand-light">
              <MapPin className="h-3.5 w-3.5" />
              <span>{project.location}</span>
            </div>
            <h3 className="font-serif text-xl font-semibold leading-snug transition-colors group-hover:text-highlight">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/75">
              {project.summary}
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
