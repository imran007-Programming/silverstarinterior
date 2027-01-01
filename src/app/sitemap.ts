import type { MetadataRoute } from "next";
import { journalPosts } from "@/data/blogs";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const lastModified = new Date("2027-01-01");

  const staticRoutes = [
    "",
    "/services",
    "/working-sample",
    "/portfolio",
    "/blogs",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}/`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const portfolioRoutes = projects.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = journalPosts.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...portfolioRoutes, ...blogRoutes];
}
