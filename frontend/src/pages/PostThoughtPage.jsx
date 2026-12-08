// importing all the required packages and files

import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Swal from "sweetalert2";
import ThoughtForm from "../components/ThoughtForm";
import thoughts from "../assets/thoughts.json";
import NotFoundPage from "./NotFoundPage";
import SangamHero from "../components/SangamHero";

// ---------- static content for the side panels ----------
const AI_STEPS = [
  { icon: "✍️", title: "You write", text: "Type a short, honest thought." },
  { icon: "🤖", title: "AI reads the emotion", text: "Sangam predicts the mood and a confidence score." },
  { icon: "📌", title: "It goes live", text: "Your note appears in the feed with its mood tag." },
];

const TIPS = [
  "Short is fine. One honest line beats a long paragraph.",
  "Write about how you feel, not about who made you feel it.",
  "Be kind. Someone on campus may need to read this today.",
];

const PostThoughtPage = () => {
  const base_url = import.meta.env.VITE_API_BASE;
  const [isloggedin, setisloggedin] = useState(false);
  // holds the suggestion the user clicked (object, so clicking the same one twice still works)
  const [suggestion, setsuggestion] = useState(null);
  const [randomthoughts, setrandomthoughts] = useState([]);
  const [loading, setloading] = useState(true);
  // live text from the form, used for the preview card
  const [draft, setdraft] = useState("");

  const checklogin = async () => {
    try {
      const res = await fetch(`${base_url}/checkUser`, {
        method: "GET",
        credentials: "include",
      });
      const data = await res.json();
      setisloggedin(data.loggedIn);
    } catch (err) {
      console.log(err);
      setisloggedin(false);
    } finally {
      setloading(false);
    }
  };

  // picks 2 different random thoughts from thoughts.json
  const pickRandomThoughts = () => {
    if (thoughts && thoughts.length > 1) {
      const thoughtscopy = [...thoughts];
      let index1 = Math.floor(Math.random() * thoughtscopy.length);
      let index2 = Math.floor(Math.random() * thoughtscopy.length);
      while (index1 === index2) {
        index2 = Math.floor(Math.random() * thoughtscopy.length);
      }
      setrandomthoughts([thoughtscopy[index1], thoughtscopy[index2]]);
    }
  };

  useEffect(() => {
    const seen = localStorage.getItem("ai_feature_seen");

    if (!seen) {
      Swal.fire({
        title: " New AI Feature Live!",
        html: "Sangam can now <b>predict the emotion</b> of your thought and show the <b>confidence score</b> using AI.",
        icon: "info",
        confirmButtonText: "Awesome!",
        confirmButtonColor: "var(--sangam-primary)",
      });

      localStorage.setItem("ai_feature_seen", "true");
    }
  }, []);

  useEffect(() => {
    checklogin();
    pickRandomThoughts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function setselectedsuggestion(thought) {
    setsuggestion({ text: thought.content, key: Date.now() });
  }

  if (loading) return <SangamHero />;

  if (!isloggedin) {
    return <NotFoundPage />;
  }

  return (
    <div className="font-oswald w-full min-h-screen flex flex-col text-text">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-10 mb-12 sm:mb-16">
        {/* Page heading */}
        <div className="text-center lg:text-left mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold first-letter:capitalize">
            What's on your mind?
          </h1>
          <p className="text-base sm:text-lg mt-2 max-w-xl mx-auto lg:mx-0">
            Share a short thought. Our AI will read the emotion behind it and tag your note for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-5 lg:gap-8 items-start">
          {/* Left: writing area + suggestions */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <section className="rounded-card border border-border bg-surface/90 shadow-card p-4 sm:p-6 md:p-8">
              <ThoughtForm suggestion={suggestion} onTextChange={setdraft} />
            </section>

            <section className="rounded-card border border-border bg-surface/90 shadow-card p-4 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold">Need inspiration?</h2>
                  <i className="text-xs sm:text-sm">Tap a thought you like to use it</i>
                </div>
                <button
                  type="button"
                  onClick={pickRandomThoughts}
                  className="shrink-0 text-sm px-3 py-1.5 rounded-button border border-border bg-surface hover:bg-highlight transition-colors"
                  aria-label="Show different suggestions"
                >
                  🔄 Shuffle
                </button>
              </div>

              {randomthoughts.length > 0 ? (
                <ul className="mt-3 flex flex-col gap-2">
                  {randomthoughts.map((thought, index) => (
                    <li key={index}>
                      <button
                        type="button"
                        className="w-full text-left bg-highlight py-3 px-4 text-text rounded-button cursor-pointer hover:bg-secondary transition-colors text-sm sm:text-base"
                        onClick={() => setselectedsuggestion(thought)}
                      >
                        {thought.content}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm">Loading thoughts .....</p>
              )}
            </section>
          </div>

          {/* Right: preview + how AI works + tips */}
          <aside className="lg:col-span-2 flex flex-col gap-5 lg:sticky lg:top-6">
            {/* Live preview */}
            <section className="rounded-card border border-border bg-surface/90 shadow-card p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold mb-3">Live preview</h2>
              <div className="bg-[#FDEE8A] rounded-card shadow-card min-h-[140px] sm:min-h-[170px] p-4 sm:p-5 flex flex-col justify-between">
                <p
                  className={`text-base sm:text-lg font-semibold leading-snug break-words ${
                    draft ? "text-text" : "text-text/50"
                  }`}
                >
                  {draft || "Your thought will appear here as you type"}
                </p>
                <div className="flex items-center justify-between mt-4 gap-2">
                  <span className="bg-surface rounded-button px-3 py-1 text-xs text-text">
                    ✨ Mood by AI
                  </span>
                  <span className="text-xs sm:text-sm">♥ 0</span>
                </div>
              </div>
              <p className="text-xs mt-2">This is how your note will look in the feed.</p>
            </section>

            {/* How the AI works */}
            <section className="rounded-card border border-border bg-surface/90 shadow-card p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold">How the AI works</h2>
              <ol className="mt-3 flex flex-col gap-3">
                {AI_STEPS.map((s, i) => (
                  <li key={s.title} className="flex gap-3 items-start">
                    <span className="shrink-0 w-9 h-9 rounded-full bg-highlight flex items-center justify-center text-lg">
                      {s.icon}
                    </span>
                    <div>
                      <p className="font-bold text-sm sm:text-base">
                        {i + 1}. {s.title}
                      </p>
                      <p className="text-xs sm:text-sm">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Writing tips */}
            <section className="rounded-card border border-border bg-surface/90 shadow-card p-4 sm:p-6">
              <h2 className="text-lg sm:text-xl font-bold">Writing tips</h2>
              <ul className="mt-3 flex flex-col gap-2 text-sm">
                {TIPS.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden="true">💡</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PostThoughtPage;