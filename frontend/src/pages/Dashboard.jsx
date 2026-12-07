import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import SangamHero from '../components/SangamHero';

const NOTE = {
  yellow: 'bg-[#FDEE8A]',
  blue: 'bg-[#BBDDFB]',
  tan: 'bg-[#F0D5B3]',
  lilac: 'bg-[#D9CCEB]',
  mint: 'bg-[#CFE8C8]',
};

// Note card: width adapts to the screen (smaller on phones)
const NoteCard = ({ text, mood, likes, color, className = '', style }) => (
  <div
    className={`${color} ${className} rounded-card shadow-card p-4 sm:p-5 w-44 sm:w-56 md:w-64 flex flex-col justify-between`}
    style={style}
  >
    <p className="text-sm sm:text-base md:text-lg font-semibold leading-snug text-text">{text}</p>
    <div className="flex items-center justify-between mt-4 sm:mt-6">
      <span className="bg-surface rounded-button px-3 py-1 text-xs text-text">{mood}</span>
      <span className="text-xs sm:text-sm text-text">♥ {likes}</span>
    </div>
  </div>
);

const features = [
  { icon: '💭', title: 'Share a thought', text: 'Write up to 100 words, pick a mood and a note colour, and post it in seconds.', color: NOTE.yellow },
  { icon: '🔎', title: 'Discover people', text: 'Browse thoughts from your campus and follow the people who say what you feel.', color: NOTE.blue },
  { icon: '❤️', title: 'See who liked it', text: 'Get a notification when someone likes your thought or follows you back.', color: NOTE.tan },
  { icon: '🌤️', title: 'Track your moods', text: 'Every note carries a mood, so your profile slowly becomes a journal.', color: NOTE.lilac },
  { icon: '🤝', title: 'Grow your circle', text: 'Followers and following live on your profile, one tap away.', color: NOTE.mint },
  { icon: '✏️', title: 'Make it yours', text: 'Edit your avatar and details whenever you like.', color: NOTE.yellow },
];

const steps = [
  { title: 'Create your account', text: 'Register with your college email. It takes under a minute.' },
  { title: 'Write your first note', text: 'Say what is on your mind and choose how it looks.' },
  { title: 'Find your people', text: 'Follow others, collect likes and start conversations.' },
];

const moods = ['Joy', 'Calm', 'Sadness', 'Neutral'];

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#moods', label: 'Moods' },
];

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) {
    return <SangamHero />;
  }

  return (
    <div className="relative w-full min-h-screen font-oswald text-text overflow-x-hidden scroll-smooth">
      <style>{`
        @keyframes sangamFloat { 0%,100% { transform: translateY(0) rotate(var(--r)); } 50% { transform: translateY(-10px) rotate(var(--r)); } }
        .sangam-float { animation: sangamFloat 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .sangam-float { animation: none; transform: rotate(var(--r)); } }
        /* Anchor links stop below the sticky bar */
        section[id] { scroll-margin-top: 6rem; }
      `}</style>

      {/* Top bar: full links on laptop, menu button on phone and tablet */}
      <header className="sticky top-0 z-30 px-3 sm:px-6 lg:px-12 pt-3 sm:pt-4">
        <div className="max-w-6xl xl:max-w-7xl mx-auto bg-surface/90 backdrop-blur border border-border rounded-card shadow-card px-3 sm:px-5 py-2 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            <a href="/" className="text-xl sm:text-2xl font-bold">Sangam</a>

            <nav className="hidden lg:flex gap-8 text-base" aria-label="Main">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="hover:underline">{l.label}</a>
              ))}
            </nav>

            <div className="flex items-center gap-1 sm:gap-2">
              <a href="/login" className="hidden sm:inline-block px-4 py-2 rounded-button hover:bg-highlight transition">Login</a>
              <a href="/register" className="bg-primary hover:bg-primary-hover font-bold px-4 sm:px-5 py-1.5 sm:py-2 text-sm sm:text-base rounded-button shadow-card transition">
                Register
              </a>
              <button
                type="button"
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-button hover:bg-highlight"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span className="relative block w-5 h-4">
                  <span className={`absolute left-0 w-5 h-0.5 bg-text transition-all ${menuOpen ? 'top-1.5 rotate-45' : 'top-0'}`} />
                  <span className={`absolute left-0 top-1.5 w-5 h-0.5 bg-text transition-opacity ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
                  <span className={`absolute left-0 w-5 h-0.5 bg-text transition-all ${menuOpen ? 'top-1.5 -rotate-45' : 'top-3'}`} />
                </span>
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="lg:hidden mt-3 pt-3 border-t border-border flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 rounded-button hover:bg-highlight"
                >
                  {l.label}
                </a>
              ))}
              <a href="/login" className="sm:hidden px-3 py-2 rounded-button hover:bg-highlight">Login</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10 sm:pt-14 lg:pt-20 pb-12 sm:pb-16 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.08]">
            Say what you feel.
            <br />
            Find who feels it too.
          </h1>
          <p className="text-base sm:text-lg md:text-xl mt-5 sm:mt-6 max-w-md mx-auto lg:mx-0">
            Sangam is a small, kind corner of the internet where college students share short thoughts and meet people who understand them.
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center lg:justify-start gap-3 mt-7 sm:mt-8">
            <a href="/register" className="text-center bg-primary hover:bg-primary-hover font-bold px-8 py-3 rounded-button shadow-card transition hover:scale-105">
              Create your account
            </a>
            <a href="/login" className="text-center bg-surface hover:bg-highlight border border-border font-bold px-8 py-3 rounded-button shadow-card transition">
              I already have one
            </a>
          </div>
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-4 mt-8 sm:mt-10 text-sm">
            <div><p className="text-2xl sm:text-3xl font-bold">100</p><p>words per thought</p></div>
            <div><p className="text-2xl sm:text-3xl font-bold">4</p><p>moods to pick from</p></div>
            <div><p className="text-2xl sm:text-3xl font-bold">1</p><p>tap to follow</p></div>
          </div>
        </div>

        {/* Floating notes: height and sizes scale with the screen */}
        <div className="relative h-[340px] sm:h-[420px] lg:h-[520px] w-full max-w-md sm:max-w-lg mx-auto">
          <div className="absolute inset-6 rounded-full bg-highlight/50 blur-3xl" aria-hidden="true" />
          <NoteCard
            text="Work hard, dream big."
            mood="Joy"
            likes="12"
            color={NOTE.yellow}
            className="sangam-float absolute top-0 left-0 h-32 sm:h-40 lg:h-44"
            style={{ '--r': '-6deg' }}
          />
          <NoteCard
            text="Watching people leave quietly hurts more than loud goodbyes."
            mood="Sadness"
            likes="5"
            color={NOTE.blue}
            className="sangam-float absolute top-28 sm:top-36 lg:top-40 right-0 h-40 sm:h-48 lg:h-52"
            style={{ '--r': '5deg', animationDelay: '1s' }}
          />
          <NoteCard
            text="Your heartbeat changes rhythm when you listen to music."
            mood="Neutral"
            likes="8"
            color={NOTE.tan}
            className="sangam-float absolute bottom-0 left-4 sm:left-8 h-36 sm:h-44 lg:h-48"
            style={{ '--r': '-2deg', animationDelay: '2s' }}
          />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold max-w-xl">Everything you need to open up</h2>
        <p className="text-base sm:text-lg mt-3 max-w-lg">Simple tools, no noise. Each one is built around a short, honest thought.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-8 sm:mt-10">
          {features.map((f) => (
            <div key={f.title} className="bg-surface/90 border border-border rounded-card shadow-card p-5 sm:p-6">
              <div className={`${f.color} w-12 h-12 rounded-card flex items-center justify-center text-2xl`}>{f.icon}</div>
              <h3 className="text-lg sm:text-xl font-bold mt-4">{f.title}</h3>
              <p className="mt-2 text-sm sm:text-base">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        <div className="bg-surface/90 border border-border rounded-card shadow-card p-6 sm:p-8 lg:p-12">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold">Start in three steps</h2>
          <ol className="grid md:grid-cols-3 gap-6 md:gap-8 mt-8 sm:mt-10">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="shrink-0 w-10 h-10 rounded-full bg-primary font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm sm:text-base">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Moods */}
      <section id="moods" className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
        <div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold">Every thought has a mood</h2>
          <p className="text-base sm:text-lg mt-4 max-w-md">
            Pick how you feel when you write. Over time your profile shows how your weeks have really gone.
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            {moods.map((m, i) => (
              <span
                key={m}
                className={`${i === 0 ? 'bg-highlight font-bold' : 'bg-surface'} border border-border rounded-button px-4 sm:px-5 py-2 text-sm sm:text-base`}
              >
                {m}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-lg w-full mx-auto lg:mx-0">
          <NoteCard text="I miss the days when everything felt simple." mood="Sadness" likes="3" color={NOTE.blue} className="!w-full h-36 sm:h-40" />
          <NoteCard text="Good chai, good friends." mood="Joy" likes="9" color={NOTE.yellow} className="!w-full h-36 sm:h-40 mt-6" />
        </div>
      </section>

      {/* Final call to action */}
      <section className="max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-6 sm:pt-8 pb-14 sm:pb-20">
        <div className="bg-primary rounded-card shadow-card p-6 sm:p-10 lg:p-16 text-center">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold">Your thought is waiting to be written</h2>
          <p className="text-base sm:text-lg mt-3">Join Sangam and see who feels the same.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7 sm:mt-8">
            <a href="/register" className="bg-surface hover:bg-highlight font-bold px-8 py-3 rounded-button shadow-card transition hover:scale-105">
              Register
            </a>
            <a href="/login" className="bg-primary-hover font-bold px-8 py-3 rounded-button shadow-card transition hover:scale-105">
              Login
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;
