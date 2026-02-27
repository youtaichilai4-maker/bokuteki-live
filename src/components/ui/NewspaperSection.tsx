interface NewspaperSectionProps {
  children: React.ReactNode;
  rule?: "thin" | "thick" | "double" | "none";
  className?: string;
}

export function NewspaperSection({
  children,
  rule = "thin",
  className = "",
}: NewspaperSectionProps) {
  const ruleClass =
    rule === "none"
      ? ""
      : rule === "double"
        ? "rule-double"
        : rule === "thick"
          ? "rule-thick"
          : "rule-thin";

  return (
    <section className={`py-4 ${ruleClass} ${className}`}>{children}</section>
  );
}
