"use client";

import { motion } from "framer-motion";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import type { FeatureItem } from "@/types/service";

interface FeatureCardProps {
  feature: FeatureItem;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow hover:border-brand/40 hover:shadow-md"
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
        <DynamicIcon name={feature.icon} className="h-6 w-6" />
      </div>
      <h3 className="font-serif text-lg font-semibold text-foreground">
        {feature.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {feature.description}
      </p>
    </motion.div>
  );
}
