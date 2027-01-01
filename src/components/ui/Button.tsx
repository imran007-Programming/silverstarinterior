import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-light"
  | "whatsapp"
  | "ghost";

type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-primary shadow-sm hover:bg-highlight-bright focus-visible:ring-brand",
  secondary:
    "bg-primary text-[#fffaf4] shadow-sm hover:bg-primary-hover focus-visible:ring-primary",
  outline:
    "border border-border bg-transparent text-primary hover:border-brand hover:text-brand-dark focus-visible:ring-brand",
  "outline-light":
    "border border-brand/40 bg-white/5 text-[#fffaf4] backdrop-blur-sm hover:border-brand hover:bg-white/10 focus-visible:ring-brand",
  whatsapp:
    "bg-brand text-primary shadow-sm hover:bg-highlight-bright focus-visible:ring-brand",
  ghost: "bg-transparent text-primary hover:bg-surface-alt",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
};

export function Button(props: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variantClasses[props.variant ?? "primary"],
    sizeClasses[props.size ?? "md"],
    props.className
  );

  if ("href" in props && props.href !== undefined) {
    const anchorProps = { ...props };
    const { href, external, children } = anchorProps;
    delete anchorProps.variant;
    delete anchorProps.size;
    delete anchorProps.className;
    delete anchorProps.external;

    if (
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:")
    ) {
      return (
        <a
          {...anchorProps}
          href={href}
          target={external || href.startsWith("http") ? "_blank" : undefined}
          rel={
            external || href.startsWith("http")
              ? "noopener noreferrer"
              : undefined
          }
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link {...anchorProps} href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonProps = { ...props };
  const { children } = buttonProps;
  delete buttonProps.variant;
  delete buttonProps.size;
  delete buttonProps.className;
  delete buttonProps.href;
  delete buttonProps.external;

  return (
    <button {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
