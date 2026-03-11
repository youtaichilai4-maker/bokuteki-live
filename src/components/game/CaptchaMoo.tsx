"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// ─── Types ───────────────────────────────────────────────────────────
type GridCell = {
  /** Image path under /images/game/ — or null for text-only cells */
  img?: string;
  /** Fallback text for text-only cells (Q3 voice question) */
  text?: string;
  /** Used for correct-answer matching */
  tag: string;
};

type Question = {
  instruction: string;
  grid: GridCell[];
  /** Tags that count as "correct" selection */
  correctTag: string;
  onCorrect: string;
  onWrong: string;
  cowGainCorrect: number;
  cowGainWrong: number;
  alwaysCorrect?: boolean;
  forcedFail?: boolean;
  forcedFailMessage?: string;
};

// ─── Image paths ─────────────────────────────────────────────────────
const IMG = (name: string) => `/images/game/${name}`;

// ─── Question Data ───────────────────────────────────────────────────
const QUESTIONS: Question[] = [
  {
    instruction: "牛の画像をすべて選択してください",
    correctTag: "cow",
    grid: [
      { img: IMG("cow1.jpg"), tag: "cow" },
      { img: IMG("house1.jpg"), tag: "other" },
      { img: IMG("cow2.jpg"), tag: "cow" },
      { img: IMG("cat1.jpg"), tag: "other" },
      { img: IMG("dog1.jpg"), tag: "other" },
      { img: IMG("cow3.jpg"), tag: "cow" },
      { img: IMG("car1.jpg"), tag: "other" },
      { img: IMG("cow4.jpg"), tag: "cow" },
      { img: IMG("flower1.jpg"), tag: "other" },
    ],
    onCorrect: "正解です。牛を見分ける能力がありますね…仲間の証です。",
    onWrong: "不正解。仲間の顔も分からないとは…矯正が必要です。",
    cowGainCorrect: 15,
    cowGainWrong: 30,
  },
  {
    instruction: "草原の画像をすべて選択してください",
    correctTag: "grass",
    grid: [
      { img: IMG("city1.jpg"), tag: "other" },
      { img: IMG("grass1.jpg"), tag: "grass" },
      { img: IMG("grass2.jpg"), tag: "grass" },
      { img: IMG("building1.jpg"), tag: "other" },
      { img: IMG("grass3.jpg"), tag: "grass" },
      { img: IMG("beach1.jpg"), tag: "other" },
      { img: IMG("grass4.jpg"), tag: "grass" },
      { img: IMG("mountain1.jpg"), tag: "other" },
      { img: IMG("desert1.jpg"), tag: "other" },
    ],
    onCorrect: "よく分かりましたね。故郷の匂いを覚えているようです。",
    onWrong: "帰巣本能が薄れています…再教育プログラムに登録しました。",
    cowGainCorrect: 18,
    cowGainWrong: 35,
  },
  {
    instruction: "正しい鳴き声を選択してください",
    correctTag: "voice",
    grid: [
      { text: "モォ", tag: "voice" },
      { text: "モ゛ォ", tag: "voice" },
      { text: "ンモォ", tag: "voice" },
      { text: "モォ゛", tag: "voice" },
      { text: "ムォォ", tag: "voice" },
      { text: "モ〜", tag: "voice" },
      { text: "ンモ〜", tag: "voice" },
      { text: "モォォ", tag: "voice" },
      { text: "モ゛〜", tag: "voice" },
    ],
    onCorrect: "素晴らしい発声です。声帯が牛に最適化されつつあります。",
    onWrong: "…どれも正解です。あなたにはすべて聞き分けられるはずですが？",
    cowGainCorrect: 20,
    cowGainWrong: 20,
    alwaysCorrect: true,
  },
  {
    instruction: "安全な場所を選択してください",
    correctTag: "farm",
    grid: [
      { img: IMG("home1.jpg"), tag: "other" },
      { img: IMG("farm1.jpg"), tag: "farm" },
      { img: IMG("office1.jpg"), tag: "other" },
      { img: IMG("school1.jpg"), tag: "other" },
      { img: IMG("farm2.jpg"), tag: "farm" },
      { img: IMG("hospital1.jpg"), tag: "other" },
      { img: IMG("station1.jpg"), tag: "other" },
      { img: IMG("farm3.jpg"), tag: "farm" },
      { img: IMG("store1.jpg"), tag: "other" },
    ],
    onCorrect: "牧場を選びましたね。本能が正常に機能しています。",
    onWrong: "そこは安全ではありません。牧場以外に安全な場所はないのです。",
    cowGainCorrect: 22,
    cowGainWrong: 40,
  },
  {
    instruction: "人間を選択してください",
    correctTag: "human",
    grid: [
      { img: IMG("cow1.jpg"), tag: "cow" },
      { img: IMG("cow5.jpg"), tag: "cow" },
      { img: IMG("cow2.jpg"), tag: "cow" },
      { img: IMG("cow6.jpg"), tag: "cow" },
      { img: IMG("cow7.jpg"), tag: "cow" },
      { img: IMG("cow3.jpg"), tag: "cow" },
      { img: IMG("cow8.jpg"), tag: "cow" },
      { img: IMG("cow4.jpg"), tag: "cow" },
      { img: IMG("cow9.jpg"), tag: "cow" },
    ],
    onCorrect: "",
    onWrong: "",
    cowGainCorrect: 0,
    cowGainWrong: 0,
    forcedFail: true,
    forcedFailMessage:
      "人間が見つかりませんでした。\nあなたの目にはもう、すべてが仲間に見えているようです。",
  },
];

// ─── Member mock labels (placeholder until real photos) ──────────────
const MEMBER_NAMES = ["Member A", "Member B", "Member C", "Member D", "Member E"];
const MEMBER_COLORS = ["#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6"];

// ─── Cow-ification stages ────────────────────────────────────────────
function getCowStageLabel(percent: number): string {
  if (percent < 15) return "人間";
  if (percent < 30) return "やや家畜";
  if (percent < 50) return "耳が生えてきた";
  if (percent < 70) return "ほぼ牛";
  if (percent < 90) return "牛";
  return "完全体";
}

// ─── Checkmark overlay ──────────────────────────────────────────────
function CheckMark() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="absolute top-1 right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shadow-md z-10"
    >
      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </motion.div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────

function CowMeter({ percent }: { percent: number }) {
  return (
    <div className="w-full mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-500 font-mono">牛化レベル</span>
        <span className="text-xs font-mono font-bold text-gray-700">
          {getCowStageLabel(percent)}
        </span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              percent < 50
                ? "linear-gradient(90deg, #4ade80, #facc15)"
                : "linear-gradient(90deg, #facc15, #ef4444)",
          }}
          initial={false}
          animate={{ width: `${Math.min(percent, 100)}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      <div className="flex justify-between mt-0.5">
        <span className="text-[10px] text-gray-400">0%</span>
        <span className="text-[10px] text-gray-400">100%</span>
      </div>
    </div>
  );
}

/** Image cell for photo-based questions */
function ImageCell({
  cell,
  selected,
  onTap,
  memberIndex,
}: {
  cell: GridCell;
  selected: boolean;
  onTap: () => void;
  memberIndex?: number;
}) {
  const isMember = memberIndex !== undefined && memberIndex >= 0;

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onTap}
      className={`aspect-square rounded-sm relative overflow-hidden transition-all
        ${selected ? "ring-3 ring-blue-500" : "ring-1 ring-gray-200 hover:ring-gray-400"}
      `}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cell.img}
        alt=""
        className="w-full h-full object-cover"
        loading="eager"
      />

      {/* Darkened overlay when selected */}
      {selected && <div className="absolute inset-0 bg-blue-500/20" />}

      {/* Member name badge */}
      {isMember && (
        <div className="absolute bottom-0 inset-x-0 bg-black/60 py-0.5 px-1">
          <div className="flex items-center gap-1 justify-center">
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: MEMBER_COLORS[memberIndex] }}
            />
            <span className="text-[9px] text-white font-bold truncate">
              {MEMBER_NAMES[memberIndex]}
            </span>
          </div>
        </div>
      )}

      {selected && <CheckMark />}
    </motion.button>
  );
}

/** Text cell for the voice question */
function TextCell({
  cell,
  selected,
  onTap,
}: {
  cell: GridCell;
  selected: boolean;
  onTap: () => void;
}) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onTap}
      className={`aspect-square rounded-sm flex items-center justify-center relative overflow-hidden transition-all
        ${selected ? "ring-3 ring-blue-500 bg-blue-50" : "bg-white ring-1 ring-gray-200 hover:bg-gray-50"}
      `}
    >
      <span className="text-base sm:text-lg font-bold text-gray-700 font-[family-name:var(--font-japanese)]">
        {cell.text}
      </span>
      {selected && <CheckMark />}
    </motion.button>
  );
}

function ResultScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-sm mx-auto text-center"
    >
      {/* Cow photo */}
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        className="w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 rounded-full overflow-hidden shadow-xl ring-4 ring-red-600"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG("cow1.jpg")} alt="" className="w-full h-full object-cover" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        {/* Red stamp effect */}
        <div className="inline-block border-4 border-red-600 rounded-lg px-6 py-3 mb-6 rotate-[-3deg]">
          <p className="text-red-600 font-bold text-xl sm:text-2xl font-[family-name:var(--font-japanese)]">
            牛 化 済
          </p>
        </div>

        <p className="text-gray-700 font-[family-name:var(--font-japanese)] text-base sm:text-lg mb-2 font-bold">
          あなたは牛化されました。
        </p>
        <p className="text-gray-600 font-[family-name:var(--font-japanese)] text-sm sm:text-base mb-8">
          ぜひライブへお越しください。
        </p>
      </motion.div>

      {/* Live info card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="bg-white rounded-xl shadow-lg p-6 text-left mb-6"
      >
        <h3 className="font-bold text-center text-lg mb-4 font-[family-name:var(--font-japanese)] border-b pb-2">
          牧歌的な家 LAST LIVE
        </h3>
        <div className="space-y-2 font-[family-name:var(--font-japanese)] text-sm">
          <p><span className="font-bold">日時：</span>3/27(金) 14:30-</p>
          <p><span className="font-bold">場所：</span>Honky Tonk</p>
          <p className="text-gray-500 text-xs">地下鉄国際会館駅から徒歩15分</p>
          <p><span className="font-bold">料金：</span>3000円</p>
          <p className="text-gray-500 text-xs">(ワンドリンク、軽食付)</p>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <a
            href="https://maps.app.goo.gl/FGsjrMtkqwKu9FrRA?g_st=ic"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg text-sm transition-colors"
          >
            Google Maps
          </a>
          <a
            href="https://forms.gle/Kb5ZCrAJZKM4RbwF7"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-ink text-white font-bold py-2 px-4 rounded-lg text-sm hover:opacity-80 transition-opacity font-[family-name:var(--font-japanese)]"
          >
            参加希望アンケート
          </a>
        </div>
      </motion.div>

      <Link href="/" className="text-gray-400 text-xs underline font-[family-name:var(--font-japanese)]">
        新聞に戻る
      </Link>
    </motion.div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────
export function CaptchaMoo() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [cowPercent, setCowPercent] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const question = QUESTIONS[currentQ];
  const isLastQuestion = currentQ === QUESTIONS.length - 1;
  const isTextQuestion = currentQ === 2;

  const toggleCell = useCallback(
    (index: number) => {
      if (submitted) return;
      setSelected((prev) => {
        const next = new Set(prev);
        if (next.has(index)) next.delete(index);
        else next.add(index);
        return next;
      });
    },
    [submitted]
  );

  const handleVerify = useCallback(() => {
    if (submitted) return;
    setSubmitted(true);

    const q = QUESTIONS[currentQ];

    // Last question — forced fail
    if (q.forcedFail) {
      setFeedback(q.forcedFailMessage ?? "");
      setTimeout(() => {
        setCowPercent(100);
        setTimeout(() => setShowResult(true), 800);
      }, 2000);
      return;
    }

    // Determine correctness
    let isCorrectAnswer: boolean;
    if (q.alwaysCorrect) {
      isCorrectAnswer = true;
    } else {
      const correctIndices = q.grid
        .map((cell, i) => (cell.tag === q.correctTag ? i : -1))
        .filter((i) => i !== -1);

      const selectedArr = Array.from(selected);
      isCorrectAnswer =
        selectedArr.length === correctIndices.length &&
        selectedArr.every((s) => correctIndices.includes(s));
    }

    const gain = isCorrectAnswer ? q.cowGainCorrect : q.cowGainWrong;
    const msg = isCorrectAnswer ? q.onCorrect : q.onWrong;

    setFeedback(msg);
    setCowPercent((prev) => Math.min(prev + gain, 100));

    setTimeout(() => {
      setFeedback(null);
      setSelected(new Set());
      setSubmitted(false);
      setCurrentQ((prev) => prev + 1);
    }, 2500);
  }, [currentQ, selected, submitted]);

  if (showResult) {
    return (
      <div className="w-full max-w-md mx-auto py-8">
        <ResultScreen />
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      <CowMeter percent={cowPercent} />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
          {/* CAPTCHA card */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Header */}
            <div className="bg-[#4285f4] px-4 py-3">
              <p className="text-white text-sm font-[family-name:var(--font-japanese)] leading-relaxed">
                {question.instruction}
              </p>
              <p className="text-white/60 text-[10px] mt-1">
                Q{currentQ + 1} / {QUESTIONS.length}
              </p>
            </div>

            {/* Grid */}
            <div className="p-2 bg-gray-100">
              <div className="grid grid-cols-3 gap-1">
                {question.grid.map((cell, i) => {
                  if (isTextQuestion) {
                    return (
                      <TextCell
                        key={i}
                        cell={cell}
                        selected={selected.has(i)}
                        onTap={() => toggleCell(i)}
                      />
                    );
                  }
                  return (
                    <ImageCell
                      key={i}
                      cell={cell}
                      selected={selected.has(i)}
                      onTap={() => toggleCell(i)}
                    />
                  );
                })}
              </div>
            </div>

            {/* Feedback area */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 py-3 bg-yellow-50 border-t border-yellow-200">
                    <p className="text-sm text-yellow-800 font-[family-name:var(--font-japanese)] whitespace-pre-line">
                      {feedback}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Footer */}
            <div className="px-4 py-3 flex items-center justify-between border-t border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={IMG("cow1.jpg")} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="leading-none">
                  <span className="text-[10px] text-gray-600 font-bold block">bCAPTCHA</span>
                  <span className="text-[8px] text-gray-400">牛認証</span>
                </div>
              </div>
              <button
                onClick={handleVerify}
                disabled={submitted}
                className={`px-5 py-1.5 rounded text-sm font-bold transition-all
                  ${
                    submitted
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-[#4285f4] text-white hover:bg-[#3367d6] active:scale-95"
                  }
                `}
              >
                {isLastQuestion ? "認証する" : "確認"}
              </button>
            </div>
          </div>

          {/* reCAPTCHA-style footer text */}
          <div className="mt-2 text-center">
            <p className="text-[9px] text-gray-400">
              Bokuteki Cattle Authentication Protocol v2.0
            </p>
            <p className="text-[9px] text-gray-400">
              Privacy - Terms - 牧場利用規約
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
