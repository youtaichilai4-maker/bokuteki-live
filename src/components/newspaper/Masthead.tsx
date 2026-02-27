import { EditionBadge } from "@/components/ui/EditionBadge";
import { edition, motto } from "@/data/content";

export function Masthead() {
  return (
    <header className="text-center py-4 md:py-6">
      {/* Top rule */}
      <div className="rule-thick mb-2" />

      {/* Motto line */}
      <p className="text-xs tracking-[0.3em] uppercase font-[family-name:var(--font-body)] mb-2 text-ink-light">
        &ldquo;{motto}&rdquo;
      </p>

      {/* Main title */}
      <h1 className="font-[family-name:var(--font-masthead)] text-5xl md:text-7xl lg:text-8xl leading-none text-ink aged-ink">
        The Bokkateki Times
      </h1>

      {/* Japanese subtitle */}
      <p className="font-[family-name:var(--font-japanese)] text-sm md:text-base tracking-[0.5em] mt-1 text-ink-light">
        牧歌的な家 新聞
      </p>

      {/* Rule */}
      <div className="rule-thin my-3" />

      {/* Edition info */}
      <EditionBadge info={edition} />

      {/* Bottom double rule */}
      <div className="rule-double mt-3" />
    </header>
  );
}
