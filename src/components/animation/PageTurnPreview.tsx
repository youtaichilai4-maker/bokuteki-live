"use client";

import { mainArticle, sideArticles, fillerArticles } from "@/data/content";

/**
 * A compact preview of the Japanese article page,
 * visible beneath the English cover as it turns.
 */
export function PageTurnPreview() {
  return (
    <div className="paper-texture w-full select-none">
      <div className="px-4 md:px-6 py-3 md:py-4">
        {/* Top filler strip */}
        <div className="grid grid-cols-3 gap-2 mb-2">
          {fillerArticles.top.map((a, i) => (
            <div
              key={i}
              className={i > 0 ? "border-l border-rule/20 pl-2" : ""}
            >
              <h4 className="filler-headline text-[5px] md:text-[7px] leading-tight mb-0.5">
                {a.headline}
              </h4>
              <p className="filler-text-single text-[4px] md:text-[6px] leading-[1.3]">
                {a.body.slice(0, 120)}...
              </p>
            </div>
          ))}
          <div className="border-l border-rule/20 pl-2">
            <h4 className="filler-headline text-[5px] md:text-[7px]">WEATHER</h4>
            <p className="filler-text-single text-[4px] md:text-[6px]">
              Kyoto — Fair skies with occasional harmony...
            </p>
          </div>
        </div>

        <div className="rule-thick" />

        {/* Main content area */}
        <div className="grid grid-cols-12 gap-1 mt-1">
          {/* Left filler */}
          <div className="col-span-2 hidden md:block pr-1 border-r border-rule/20">
            {fillerArticles.left.slice(0, 2).map((a, i) => (
              <div key={i} className="mb-1">
                <h4 className="filler-headline text-[4px] md:text-[6px] leading-tight mb-0.5">
                  {a.headline}
                </h4>
                <p className="filler-text-single text-[4px] md:text-[5px] leading-[1.3]">
                  {a.body.slice(0, 80)}...
                </p>
              </div>
            ))}
          </div>

          {/* Center — Japanese article */}
          <div className="col-span-12 md:col-span-8 px-1 md:px-3">
            <h2 className="font-[family-name:var(--font-japanese)] font-[family-name:var(--font-headline)] text-sm md:text-xl font-black text-center aged-ink leading-tight mb-1">
              {mainArticle.headline}
            </h2>
            {mainArticle.subheadline && (
              <p className="font-[family-name:var(--font-japanese)] text-[6px] md:text-[9px] text-center text-ink-light mb-1">
                {mainArticle.subheadline}
              </p>
            )}
            <div className="rule-thin mb-1" />
            <div className="text-[5px] md:text-[8px] font-[family-name:var(--font-japanese)] leading-[1.4] text-justify">
              {mainArticle.body.slice(0, 4).map((p, i) => {
                if (typeof p === "string") {
                  return (
                    <p key={i} className="mb-1">
                      {p}
                    </p>
                  );
                }
                return null;
              })}
            </div>

            {/* Live info box */}
            <div className="border border-ink/60 p-1.5 mt-1">
              <h3 className="font-[family-name:var(--font-japanese)] text-[7px] md:text-[10px] font-bold text-center mb-0.5">
                {sideArticles[0].headline}
              </h3>
              {sideArticles[0].body.map((line, i) => {
                if (typeof line === "string") {
                  return (
                    <p
                      key={i}
                      className="font-[family-name:var(--font-japanese)] text-[6px] md:text-[8px] text-center font-bold"
                    >
                      {line}
                    </p>
                  );
                }
                if (line.type === "link") {
                  return (
                    <p
                      key={i}
                      className="font-[family-name:var(--font-japanese)] text-[6px] md:text-[8px] text-center font-bold"
                    >
                      {line.text}
                    </p>
                  );
                }
                return null;
              })}
            </div>
          </div>

          {/* Right filler */}
          <div className="col-span-2 hidden md:block pl-1 border-l border-rule/20">
            {fillerArticles.right.slice(0, 2).map((a, i) => (
              <div key={i} className="mb-1">
                <h4 className="filler-headline text-[4px] md:text-[6px] leading-tight mb-0.5">
                  {a.headline}
                </h4>
                <p className="filler-text-single text-[4px] md:text-[5px] leading-[1.3]">
                  {a.body.slice(0, 80)}...
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rule-thick mt-2" />
      </div>
    </div>
  );
}
