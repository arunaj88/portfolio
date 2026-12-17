type AvatarProps = { initials: string; size?: "sm" | "md" | "lg"; className?: string };

const sizes = {
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-20 w-20 text-2xl",
};

/** Initials-based avatar (used instead of a photo). */
export function Avatar({ initials, size = "md", className = "" }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-display font-semibold tracking-wide text-accent-fg ring-1 ring-white/10 ${sizes[size]} ${className}`}
    >
      {initials}
    </span>
  );
}
