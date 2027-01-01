import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface EditorialLinkProps {
  href: string;
  children: string;
  external?: boolean;
  theme?: "light" | "dark";
  className?: string;
}

export function EditorialLink({
  href,
  children,
  external = false,
  theme = "light",
  className,
}: EditorialLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-1.5 border-b pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
    theme === "dark"
      ? "border-brand-light/50 text-brand-light hover:border-highlight hover:text-highlight"
      : "border-primary/40 text-primary hover:border-brand hover:text-secondary",
    className
  );

  const isExternal =
    external ||
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
      >
        <span>{children}</span>
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:scale-115" />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      <span>{children}</span>
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}
