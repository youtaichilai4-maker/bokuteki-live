interface ArticleHeadlineProps {
  children: React.ReactNode;
  size?: "lg" | "md" | "sm";
  className?: string;
}

const sizes = {
  lg: "text-4xl md:text-5xl lg:text-6xl leading-tight",
  md: "text-2xl md:text-3xl leading-snug",
  sm: "text-lg md:text-xl leading-snug",
};

export function ArticleHeadline({
  children,
  size = "md",
  className = "",
}: ArticleHeadlineProps) {
  const Tag = size === "lg" ? "h1" : size === "md" ? "h2" : "h3";
  return (
    <Tag
      className={`font-[family-name:var(--font-headline)] font-black aged-ink ${sizes[size]} ${className}`}
    >
      {children}
    </Tag>
  );
}
