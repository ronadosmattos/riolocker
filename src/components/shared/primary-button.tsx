import Link from "next/link";
import { MouseEventHandler, ReactNode } from "react";

type PrimaryButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
};

const variants = {
  primary: {
    background: "var(--color-accent)",
    color: "var(--color-white)",
    border: "1px solid var(--color-accent)",
  },
  secondary: {
    background: "var(--color-white)",
    color: "var(--color-primary)",
    border: "1px solid rgba(20, 49, 77, 0.16)",
  },
  ghost: {
    background: "transparent",
    color: "var(--color-primary)",
    border: "1px dashed rgba(20, 49, 77, 0.2)",
  },
};

const sharedStyle = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  minHeight: 52,
  padding: "0 18px",
  borderRadius: "999px",
  fontWeight: 700,
  transition: "transform 0.2s ease, opacity 0.2s ease",
} satisfies React.CSSProperties;

export function PrimaryButton({
  children,
  disabled = false,
  onClick,
  variant = "primary",
  href,
}: PrimaryButtonProps) {
  const style = {
    ...sharedStyle,
    ...variants[variant],
    opacity: disabled ? 0.55 : 1,
    pointerEvents: disabled ? "none" : "auto",
  } satisfies React.CSSProperties;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");

    if (isExternal) {
      return (
        <a
          href={href}
          style={style}
          aria-disabled={disabled}
          target="_blank"
          rel="noreferrer"
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} style={style} aria-disabled={disabled}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled} style={style}>
      {children}
    </button>
  );
}
