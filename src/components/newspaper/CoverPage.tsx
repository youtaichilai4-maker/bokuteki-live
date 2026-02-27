import { edition, motto, coverPage } from "@/data/content";

export function CoverPage() {
  return (
    <div className="paper-texture w-full h-full overflow-hidden select-none">
      <div className="px-4 md:px-6 py-3 md:py-4 max-w-full">
        {/* Masthead */}
        <div className="rule-thick mb-1" />
        <p className="text-center text-[7px] md:text-[9px] tracking-[0.3em] uppercase font-[family-name:var(--font-body)] mb-0.5 text-ink-light">
          &ldquo;{motto}&rdquo;
        </p>
        <h1 className="font-[family-name:var(--font-masthead)] text-3xl md:text-5xl text-center leading-none text-ink aged-ink">
          The Bokkateki Times
        </h1>
        <div className="rule-thin my-1" />
        <div className="flex items-center justify-center gap-3 text-[7px] md:text-[8px] tracking-[0.15em] uppercase font-[family-name:var(--font-body)] text-ink-light">
          <span>Vol. {edition.volume} No. {edition.issue}</span>
          <span>|</span>
          <span>{edition.edition}</span>
          <span>|</span>
          <span>{edition.date}</span>
        </div>
        <div className="rule-double mt-1 mb-2" />

        {/* Main headline */}
        <h2 className="font-[family-name:var(--font-headline)] text-xl md:text-3xl font-black text-center leading-tight aged-ink mb-1">
          {coverPage.mainHeadline}
        </h2>
        <p className="font-[family-name:var(--font-filler)] text-[9px] md:text-xs text-center text-ink-light italic mb-2">
          {coverPage.mainSubheadline}
        </p>
        <div className="rule-thin mb-2" />

        {/* Main body */}
        <p className="filler-text-single text-[8px] md:text-[10px] leading-[1.4] mb-2">
          {coverPage.mainBody}
        </p>

        <div className="rule-thin mb-2" />

        {/* Column articles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {coverPage.columns.map((col, i) => (
            <div
              key={i}
              className={`${i > 0 ? "border-l border-rule/25 pl-2" : ""}`}
            >
              <h3 className="filler-headline text-[6px] md:text-[8px] leading-tight mb-0.5">
                {col.headline}
              </h3>
              <div className="border-t border-rule/20 mb-1" />
              <p className="filler-text-single text-[6px] md:text-[8px] leading-[1.35]">
                {col.body}
              </p>
            </div>
          ))}
        </div>

        {/* Classifieds footer */}
        <div className="rule-thin mt-2 mb-1" />
        <div className="flex gap-1 items-start">
          <span className="filler-headline text-[6px] md:text-[7px] shrink-0">
            CLASSIFIED —
          </span>
          <p className="filler-text-single text-[5px] md:text-[7px] leading-[1.3]">
            {coverPage.classifieds}
          </p>
        </div>
        <div className="rule-thick mt-1" />
      </div>
    </div>
  );
}
