import type { EditionInfo } from "@/types/content";

export function EditionBadge({ info }: { info: EditionInfo }) {
  return (
    <div className="flex items-center justify-center gap-4 text-xs tracking-[0.2em] uppercase font-[family-name:var(--font-body)]">
      <span>Vol. {info.volume} No. {info.issue}</span>
      <span className="text-rule">|</span>
      <span>{info.edition}</span>
      <span className="text-rule">|</span>
      <span>{info.date}</span>
    </div>
  );
}
