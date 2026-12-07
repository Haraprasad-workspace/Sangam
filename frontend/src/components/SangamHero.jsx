import React, { useState, useEffect } from "react";

const STATUS = [
  "Warming up your notes",
  "Finding thoughts near you",
  "Sorting by mood",
  "Almost there",
];

const TIPS = [
  "Tip: tap a suggestion on the Write page to use it as your thought.",
  "Tip: follow someone and their thoughts show up in your feed.",
  "Tip: every note has a mood, pick the one that fits.",
  "Tip: you can keep a thought short. Even one line is enough.",
];

// Monkey size scales with the screen: small on phones, bigger on desktops,
// and it also shrinks on short (landscape) screens so it never covers content.
const MONKEY_W = "clamp(56px, min(16vw, 22vh), 180px)";

const Monkey = ({ pose = "think", className = "" }) => {
  const brown = "#8B5E3C";
  const tan = "#F0D5B3";
  const dark = "#3B2A1E";
  const dance = pose === "dance";
  return (
    <svg viewBox="0 0 120 150" className={className} aria-hidden="true">
      <path d="M84 120 C112 120 112 84 96 78" fill="none" stroke={brown} strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="45" cy="138" rx="13" ry="7" fill={brown} />
      <ellipse cx="75" cy="138" rx="13" ry="7" fill={brown} />
      <ellipse cx="60" cy="105" rx="26" ry="31" fill={brown} />
      <ellipse cx="60" cy="110" rx="16" ry="20" fill={tan} />
      {dance ? (
        <>
          <path d="M38 92 C22 84 18 66 22 52" fill="none" stroke={brown} strokeWidth="9" strokeLinecap="round" />
          <path d="M82 92 C98 84 102 66 98 52" fill="none" stroke={brown} strokeWidth="9" strokeLinecap="round" />
          <circle cx="22" cy="50" r="6" fill={tan} />
          <circle cx="98" cy="50" r="6" fill={tan} />
        </>
      ) : (
        <>
          <path d="M38 92 C30 104 30 114 34 122" fill="none" stroke={brown} strokeWidth="9" strokeLinecap="round" />
          <path d="M82 94 C92 100 86 82 68 76" fill="none" stroke={brown} strokeWidth="9" strokeLinecap="round" />
          <circle cx="66" cy="74" r="6" fill={tan} />
        </>
      )}
      <circle cx="29" cy="46" r="11" fill={brown} />
      <circle cx="91" cy="46" r="11" fill={brown} />
      <circle cx="29" cy="46" r="5.5" fill={tan} />
      <circle cx="91" cy="46" r="5.5" fill={tan} />
      <circle cx="60" cy="46" r="31" fill={brown} />
      <ellipse cx="60" cy="54" rx="23" ry="19" fill={tan} />
      {dance ? (
        <>
          <path d="M44 46 Q50 40 56 46" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round" />
          <path d="M64 46 Q70 40 76 46" fill="none" stroke={dark} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="50" cy="46" r="3.5" fill={dark} />
          <circle cx="70" cy="46" r="3.5" fill={dark} />
          <circle cx="51" cy="44.5" r="1.2" fill="#fff" />
          <circle cx="71" cy="44.5" r="1.2" fill="#fff" />
          <path d="M44 38 L55 36" stroke={dark} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M65 36 L76 38" stroke={dark} strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      <circle cx="56" cy="56" r="1.4" fill={dark} />
      <circle cx="64" cy="56" r="1.4" fill={dark} />
      {dance ? (
        <path d="M48 62 Q60 76 72 62 Q60 66 48 62Z" fill="#C0504D" stroke={dark} strokeWidth="2" strokeLinejoin="round" />
      ) : (
        <path d="M54 64 Q60 62 66 66" fill="none" stroke={dark} strokeWidth="2.5" strokeLinecap="round" />
      )}
      <circle cx="43" cy="58" r="3.5" fill="#F4C0D1" opacity=".8" />
      <circle cx="77" cy="58" r="3.5" fill="#F4C0D1" opacity=".8" />
    </svg>
  );
};

const SangamHero = () => {
  const [progress, setProgress] = useState(8);
  const [step, setStep] = useState(0);
  const [tip, setTip] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setProgress((p) => p + (96 - p) * 0.07), 120);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => Math.min(s + 1, STATUS.length - 1)), 1800);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTip((t) => (t + 1) % TIPS.length), 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="sg-root relative flex flex-col items-center justify-center bg-secondary text-text text-center px-4 overflow-hidden">
      <style>{`
        .sg-root { min-height: 100vh; min-height: 100svh; }
        @keyframes sgDrop { 0% { opacity:0; transform: translateY(-40px) rotate(var(--r0)) scale(.9); } 70% { opacity:1; transform: translateY(6px) rotate(var(--r)) scale(1); } 100% { opacity:1; transform: translateY(0) rotate(var(--r)); } }
        @keyframes sgFloat { 0%,100% { transform: translateY(0) rotate(var(--r)); } 50% { transform: translateY(-6px) rotate(var(--r)); } }
        @keyframes sgFade { 0% { opacity:0; transform: translateY(6px); } 100% { opacity:1; transform: translateY(0); } }
        @keyframes sgShimmer { 0% { background-position: -200px 0; } 100% { background-position: 200px 0; } }
        @keyframes sgDot { 0%,80%,100% { opacity:.2; } 40% { opacity:1; } }
        @keyframes sgDance { 0%,100% { transform: translateY(0) rotate(-6deg); } 25% { transform: translateY(-14px) rotate(0deg); } 50% { transform: translateY(0) rotate(6deg); } 75% { transform: translateY(-14px) rotate(0deg); } }
        @keyframes sgThink { 0%,100% { transform: rotate(-2deg); } 50% { transform: rotate(3deg); } }
        @keyframes sgBubble { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-5px) scale(1.04); } }
        @keyframes sgTwinkle { 0%,100% { opacity:.25; transform: scale(.8); } 50% { opacity:1; transform: scale(1.2); } }
        @keyframes sgNote { 0% { opacity:0; transform: translate(0,0) rotate(0deg); } 20% { opacity:1; } 100% { opacity:0; transform: translate(26px,-90px) rotate(20deg); } }
        .sg-note { opacity:0; animation: sgDrop .7s cubic-bezier(.2,.8,.3,1) forwards, sgFloat 4s ease-in-out infinite; }
        .sg-fade { animation: sgFade .5s ease both; }
        .sg-line { background: linear-gradient(90deg, rgba(255,255,255,.25) 0, rgba(255,255,255,.7) 50%, rgba(255,255,255,.25) 100%); background-size: 400px 100%; animation: sgShimmer 1.4s linear infinite; }
        .sg-dot { animation: sgDot 1.2s infinite; }
        .sg-dance { animation: sgDance 1.2s ease-in-out infinite; transform-origin: 50% 100%; }
        .sg-think { animation: sgThink 3s ease-in-out infinite; transform-origin: 50% 100%; }
        .sg-bubble { animation: sgBubble 2.6s ease-in-out infinite; }
        .sg-twinkle { animation: sgTwinkle 2.4s ease-in-out infinite; }
        .sg-musicnote { opacity:0; animation: sgNote 2.4s ease-out infinite; }

        /* Phones: keep room under the content for the two monkeys */
        @media (max-width: 639px) {
          .sg-content { padding-bottom: calc(${MONKEY_W} * 1.25 + 12px); }
        }
        /* Short screens (phones in landscape, small laptop windows): drop the extras */
        @media (max-height: 560px) {
          .sg-hide-short { display: none; }
          .sg-content { padding-bottom: 0; }
        }
        /* Very small phones */
        @media (max-width: 359px) {
          .sg-stack { transform: scale(.85); margin-bottom: 1.5rem; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sg-note { animation: none; opacity:1; transform: rotate(var(--r)); }
          .sg-line, .sg-dot, .sg-dance, .sg-think, .sg-bubble, .sg-twinkle, .sg-musicnote { animation: none; }
          .sg-musicnote { opacity:.6; }
        }
      `}</style>

      {/* Playful background layer */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <div className="absolute -top-16 -left-16 w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-highlight/50 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute top-1/3 -right-20 w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-[#BBDDFB]/50 blur-3xl" />

        {[
          ["top-[8%] left-[10%]", "0s", "text-xl sm:text-2xl"],
          ["top-[14%] right-[14%]", ".6s", "text-lg sm:text-xl"],
          ["top-[38%] left-[5%]", "1.2s", "text-base sm:text-lg"],
          ["top-[30%] right-[6%]", ".3s", "text-xl sm:text-2xl"],
          ["top-[62%] left-[22%] hidden sm:block", "1.5s", "text-base"],
          ["top-[56%] right-[24%] hidden sm:block", ".9s", "text-lg"],
        ].map(([pos, delay, size], i) => (
          <span key={i} className={`sg-twinkle absolute ${pos} ${size}`} style={{ animationDelay: delay }}>
            ✦
          </span>
        ))}

        {/* thinking monkey, bottom left */}
        <div className="absolute bottom-2 left-2 sm:bottom-6 sm:left-[4vw]" style={{ width: MONKEY_W }}>
          <div
            className="sg-bubble absolute bg-surface border border-border rounded-card shadow-card px-2 py-1 sm:px-3 sm:py-2 font-medium whitespace-nowrap"
            style={{ top: "-42%", left: "48%", fontSize: "clamp(11px, 1.5vw, 16px)" }}
          >
            hmm… 💡
            <span className="absolute -bottom-2 left-1 w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-surface border border-border" />
            <span className="absolute -bottom-4 -left-1 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-surface border border-border" />
          </div>
          <Monkey pose="think" className="sg-think w-full h-auto drop-shadow" />
        </div>

        {/* dancing monkey, bottom right */}
        <div className="absolute bottom-2 right-2 sm:bottom-6 sm:right-[4vw]" style={{ width: MONKEY_W }}>
          <span className="sg-musicnote absolute -top-3 left-1 text-lg sm:text-2xl" style={{ animationDelay: "0s" }}>♪</span>
          <span className="sg-musicnote absolute -top-1 right-0 text-xl sm:text-3xl" style={{ animationDelay: ".8s" }}>♫</span>
          <span className="sg-musicnote absolute top-3 left-8 text-base sm:text-xl" style={{ animationDelay: "1.6s" }}>♪</span>
          <Monkey pose="dance" className="sg-dance w-full h-auto drop-shadow" />
        </div>
      </div>

      {/* Main content */}
      <div className="sg-content relative z-10 flex flex-col items-center w-full max-w-md py-6">
        <div className="sg-stack sg-hide-short relative w-64 h-48 mb-8 sm:mb-10" aria-hidden="true">
          <div
            className="sg-note absolute left-0 top-4 w-36 h-28 rounded-card shadow-card bg-[#BBDDFB] p-3 text-left"
            style={{ "--r": "-8deg", "--r0": "-20deg", animationDelay: "0.1s, 0.9s" }}
          >
            <div className="sg-line h-2 w-20 rounded mb-2" />
            <div className="sg-line h-2 w-14 rounded" />
          </div>
          <div
            className="sg-note absolute right-0 top-8 w-36 h-28 rounded-card shadow-card bg-[#F0D5B3] p-3 text-left"
            style={{ "--r": "7deg", "--r0": "20deg", animationDelay: "0.4s, 1.2s" }}
          >
            <div className="sg-line h-2 w-24 rounded mb-2" />
            <div className="sg-line h-2 w-16 rounded" />
          </div>
          <div
            className="sg-note absolute left-14 top-0 w-36 h-28 rounded-card shadow-card bg-[#FDEE8A] p-3 text-left"
            style={{ "--r": "-1deg", "--r0": "-6deg", animationDelay: "0.7s, 1.5s" }}
          >
            <div className="sg-line h-2 w-24 rounded mb-2" />
            <div className="sg-line h-2 w-20 rounded mb-2" />
            <div className="sg-line h-2 w-12 rounded" />
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl text-text font-bold mb-1">Sangam</h1>
        <p className="text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">A thought sharing platform</p>

        <div
          className="w-[min(20rem,80vw)] h-2 rounded-button bg-surface/60 overflow-hidden"
          role="progressbar"
          aria-label="Loading Sangam"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="h-full rounded-button bg-primary transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p key={step} className="sg-fade text-base sm:text-lg font-medium mt-4 flex items-center gap-1">
          {STATUS[step]}
          <span className="sg-dot" style={{ animationDelay: "0s" }}>.</span>
          <span className="sg-dot" style={{ animationDelay: ".2s" }}>.</span>
          <span className="sg-dot" style={{ animationDelay: ".4s" }}>.</span>
        </p>

        <p key={tip} className="sg-fade sg-hide-short text-sm max-w-xs mt-5 sm:mt-6 min-h-[2.5rem] opacity-90">
          {TIPS[tip]}
        </p>

        <p className="text-xs sm:text-sm opacity-80 mt-6 sm:mt-10">
          Designed and developed by <span className="text-text font-semibold">Haraprasad</span>
        </p>
      </div>
    </div>
  );
};

export default SangamHero;
