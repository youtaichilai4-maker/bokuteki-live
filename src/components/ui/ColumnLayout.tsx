interface ColumnLayoutProps {
  children: React.ReactNode;
  columns?: 2 | 3;
  className?: string;
}

export function ColumnLayout({
  children,
  columns = 2,
  className = "",
}: ColumnLayoutProps) {
  const gridClass =
    columns === 3
      ? "md:grid-cols-3"
      : "md:grid-cols-2";

  return (
    <div
      className={`grid grid-cols-1 ${gridClass} gap-6 md:gap-8 ${className}`}
    >
      {children}
    </div>
  );
}

export function Column({
  children,
  className = "",
  divider = false,
}: {
  children: React.ReactNode;
  className?: string;
  divider?: boolean;
}) {
  return (
    <div
      className={`${divider ? "md:border-l md:border-rule md:pl-6" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
