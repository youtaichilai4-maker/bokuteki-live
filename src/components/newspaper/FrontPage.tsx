import Link from "next/link";
import { Masthead } from "./Masthead";
import { ArticleHeadline } from "@/components/ui/ArticleHeadline";
import { NewspaperSection } from "@/components/ui/NewspaperSection";
import {
  mainArticle,
  sideArticles,
  weatherReport,
  fillerArticles,
} from "@/data/content";
import type { ContentBlock } from "@/types/content";

function ArticleContentRenderer({ content }: { content: ContentBlock[] }) {
  return (
    <>
      {content.map((item, i) => {
        if (typeof item === 'string') {
          return (
            <p
              key={i}
              className={`mb-4 ${i === 0 ? "drop-cap" : ""}`}
            >
              {item}
            </p>
          );
        }
        if (item.type === 'image') {
          return (
            <figure key={i} className="mb-4">
              <img
                src={item.src}
                alt={item.caption || ""}
                className="w-full h-auto grayscale contrast-125 brightness-90 sepia-[.3] border border-ink/20"
              />
              {item.caption && (
                <figcaption className="text-xs text-center font-[family-name:var(--font-body)] mt-1 italic opacity-80">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          );
        }
        if (item.type === 'link') {
          return (
            <div key={i} className="mb-4 text-center">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border-2 border-ink px-4 py-2 font-[family-name:var(--font-japanese)] text-sm font-bold hover:bg-ink hover:text-paper transition-colors"
              >
                {item.text}
              </a>
            </div>
          );
        }
        return null;
      })}
    </>
  );
}

function FillerArticle({
  headline,
  body,
}: {
  headline: string;
  body: string;
}) {
  return (
    <div className="mb-3">
      <h4 className="filler-headline text-[0.65rem] md:text-xs mb-1 leading-tight">
        {headline}
      </h4>
      <div className="rule-thin mb-1 opacity-20" />
      <p className="filler-text-single">{body}</p>
    </div>
  );
}

export function FrontPage() {
  return (
    <div className="paper-texture min-h-screen">
      <div className="max-w-7xl mx-auto px-3 md:px-6 py-4">
        <Masthead />

        {/* Top filler strip */}
        <NewspaperSection rule="thin" className="mt-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {fillerArticles.top.map((a, i) => (
              <div
                key={i}
                className={i > 0 ? "md:border-l md:border-rule/30 md:pl-4" : ""}
              >
                <FillerArticle headline={a.headline} body={a.body} />
              </div>
            ))}
            <div className="md:border-l md:border-rule/30 md:pl-4">
              <FillerArticle
                headline={weatherReport.headline}
                body={weatherReport.body}
              />
            </div>
          </div>
        </NewspaperSection>

        <div className="rule-thick" />

        {/* === MAIN 3-COLUMN LAYOUT === */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0 mt-2">
          {/* LEFT FILLER COLUMN */}
          <div className="hidden md:block md:col-span-2 pr-3 border-r border-rule/30">
            {fillerArticles.left.map((a, i) => (
              <FillerArticle key={i} headline={a.headline} body={a.body} />
            ))}
          </div>

          {/* CENTER — MAIN JAPANESE ARTICLE */}
          <div className="md:col-span-8 px-0 md:px-5">
            {/* Main headline */}
            <NewspaperSection rule="none" className="mt-2">
              <ArticleHeadline
                size="lg"
                className="text-center font-[family-name:var(--font-japanese)]"
              >
                {mainArticle.headline}
              </ArticleHeadline>
              {mainArticle.subheadline && (
                <p className="text-center font-[family-name:var(--font-japanese)] text-base md:text-lg mt-2 text-ink-light">
                  {mainArticle.subheadline}
                </p>
              )}
            </NewspaperSection>

            <div className="rule-thin" />

            {/* Byline */}
            <div className="flex justify-between items-center py-2 text-xs font-[family-name:var(--font-body)] tracking-wide uppercase text-ink-light">
              <span>
                {mainArticle.dateline && `${mainArticle.dateline} — `}
                {mainArticle.byline}
              </span>
            </div>

            <div className="rule-thin" />

            {/* Article body + side info */}
            <NewspaperSection rule="none" className="mt-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Main body — 2 cols */}
                <div className="md:col-span-2">
                  <div className="newspaper-text font-[family-name:var(--font-japanese)]">
                    <ArticleContentRenderer content={mainArticle.body} />
                  </div>
                </div>

                {/* Sidebar info */}
                <div className="md:border-l md:border-rule md:pl-4">
                  {/* Live info box */}
                  <div className="border-2 border-ink p-4 mb-5">
                    <ArticleHeadline
                      size="sm"
                      className="font-[family-name:var(--font-japanese)] mb-3 text-center"
                    >
                      {sideArticles[0].headline}
                    </ArticleHeadline>
                    <div className="rule-thin mb-3" />
                    {sideArticles[0].body.map((line, i) => {
                      if (typeof line === "string") {
                        return (
                          <p
                            key={i}
                            className="font-[family-name:var(--font-japanese)] text-sm mb-1 text-center font-bold"
                          >
                            {line}
                          </p>
                        );
                      }
                      if (line.type === "link") {
                        return (
                          <p
                            key={i}
                            className="font-[family-name:var(--font-japanese)] text-sm mb-1 text-center font-bold"
                          >
                            <a
                              href={line.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline hover:text-ink/70"
                            >
                              {line.text}
                            </a>
                          </p>
                        );
                      }
                      return null;
                    })}
                  </div>

                  {/* Side article */}
                  <ArticleHeadline
                    size="sm"
                    className="font-[family-name:var(--font-japanese)] mb-2"
                  >
                    {sideArticles[1].headline}
                  </ArticleHeadline>
                  <div className="rule-thin mb-2" />
                  {sideArticles[1].body.map((para, i) => {
                    if (typeof para === "string") {
                      return (
                        <p
                          key={i}
                          className="newspaper-text font-[family-name:var(--font-japanese)] text-sm mb-3"
                        >
                          {para}
                        </p>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            </NewspaperSection>
          </div>

          {/* RIGHT FILLER COLUMN */}
          <div className="hidden md:block md:col-span-2 pl-3 border-l border-rule/30">
            {fillerArticles.right.map((a, i) => (
              <FillerArticle key={i} headline={a.headline} body={a.body} />
            ))}
          </div>
        </div>

        {/* Bottom filler strip */}
        <div className="rule-double mt-4" />
        <NewspaperSection rule="none" className="mt-2">
          {fillerArticles.bottom.map((a, i) => (
            <div key={i} className="filler-text">
              <span className="filler-headline text-xs">{a.headline} — </span>
              {a.body}
            </div>
          ))}
        </NewspaperSection>

        {/* "Experience the live" button */}
        <div className="rule-double mt-10" />
        <div className="py-12 md:py-16 text-center bg-ink/[0.03]">
          <p className="text-sm md:text-base text-ink-light font-[family-name:var(--font-japanese)] mb-4 tracking-wider">
            ▼ 入場認証が必要です ▼
          </p>
          <Link
            href="/game"
            className="inline-block bg-ink text-paper border-4 border-ink px-14 md:px-20 py-6 md:py-7 font-[family-name:var(--font-japanese)] text-2xl md:text-3xl font-black hover:bg-transparent hover:text-ink transition-colors tracking-widest shadow-lg"
          >
            ライブを体験してみる
          </Link>
          <p className="mt-4 text-xs text-ink-faded font-[family-name:var(--font-japanese)] tracking-wide">
            ※ 認証完了後、会場情報が表示されます
          </p>
        </div>
        <div className="rule-double" />

        <div className="rule-thin mt-4" />
        <p className="text-center text-xs font-[family-name:var(--font-body)] tracking-[0.2em] uppercase py-3 text-ink-light">
          Continued on Page A2 &mdash; セットリスト特報は次号にて
        </p>
        <div className="rule-thin" />
      </div>
    </div>
  );
}
