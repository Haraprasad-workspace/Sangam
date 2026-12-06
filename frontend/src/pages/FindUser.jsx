import React, { useEffect, useState } from "react";
import { Search, Users } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Follow from "../components/Follow";
import SangamHero from "../components/SangamHero";
import { Link } from "react-router-dom";

const PAGE_SIZE = 6;

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const FindUser = () => {
  const base_url = import.meta.env.VITE_API_BASE;
  const [userList, setUserList] = useState([]);
  const [followingIds, setFollowingIds] = useState([]);
  const [followerIds, setFollowerIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Suggested");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const loadPeople = async () => {
      try {
        setError("");
        const profileResponse = await fetch(`${base_url}/getProfile`, {
          credentials: "include",
        });
        if (!profileResponse.ok) {
          throw new Error("Your profile could not be loaded.");
        }
        const currentUser = await profileResponse.json();

        const [usersResponse, followingResponse, followersResponse] =
          await Promise.all([
            fetch(`${base_url}/getusers`, { credentials: "include" }),
            fetch(`${base_url}/getfollowings/${currentUser._id}`, {
              credentials: "include",
            }),
            fetch(`${base_url}/getfollowers/${currentUser._id}`, {
              credentials: "include",
            }),
          ]);

        if (!usersResponse.ok || !followingResponse.ok || !followersResponse.ok) {
          throw new Error("People and connections could not be loaded.");
        }

        const [usersResult, followingResult, followersResult] =
          await Promise.all([
            usersResponse.json(),
            followingResponse.json(),
            followersResponse.json(),
          ]);

        setUserList(
          (usersResult.users || []).filter(
            (person) => person._id !== currentUser._id
          )
        );
        setFollowingIds(
          (followingResult.profiles || []).map((connection) =>
            String(connection.following)
          )
        );
        setFollowerIds(
          (followersResult.profiles || []).map((connection) =>
            String(connection.follower)
          )
        );
      } catch (loadError) {
        console.error(loadError);
        setError(loadError.message || "People could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    loadPeople();
  }, [base_url]);

  if (loading) {
    return <SangamHero />;
  }

  const peopleByTab = {
    Suggested: userList,
    Following: userList.filter((person) =>
      followingIds.includes(String(person._id))
    ),
    Followers: userList.filter((person) =>
      followerIds.includes(String(person._id))
    ),
  };
  const filteredPeople = (peopleByTab[activeTab] || []).filter((person) =>
    (person.name || "").toLowerCase().includes(search.trim().toLowerCase())
  );
  const visiblePeople = filteredPeople.slice(0, visibleCount);

  const selectTab = (tab) => {
    setActiveTab(tab);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="flex min-h-screen w-full flex-col font-sans">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-3 py-4 pb-20 md:px-5 md:pb-6">
        <section className="flex-1 rounded-card border border-feed-border bg-surface/90 p-4 shadow-card backdrop-blur-sm sm:p-6">
          <header className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold text-text sm:text-2xl">
                Connect with people
              </h1>
              <p className="mt-1 text-sm text-muted sm:text-base">
                Follow classmates to see their thoughts in your feed.
              </p>
            </div>
            <div className="shrink-0 rounded-button bg-background/80 px-3 py-2 text-center">
              <span className="block font-semibold leading-tight text-text">
                {followingIds.length}
              </span>
              <span className="text-xs text-muted">Following</span>
            </div>
          </header>

          <label className="flex items-center gap-3 rounded-full border border-border bg-background/70 px-4 py-2.5 text-muted focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search by name</span>
            <input
              className="w-full bg-transparent text-sm text-text outline-none placeholder:text-muted"
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Search by name"
            />
          </label>

          <div className="mt-3 flex flex-wrap gap-2" aria-label="People filters">
            {["Suggested", "Following", "Followers"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => selectTab(tab)}
                aria-pressed={activeTab === tab}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  activeTab === tab
                    ? "border-primary bg-primary/20 font-medium text-text"
                    : "border-feed-border bg-surface text-text hover:bg-highlight"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {error ? (
            <div className="sangam-empty-state mt-4" role="alert">
              <p>{error}</p>
              <button
                type="button"
                className="mt-3 text-sm font-semibold text-text underline underline-offset-4"
                onClick={() => window.location.reload()}
              >
                Try again
              </button>
            </div>
          ) : filteredPeople.length === 0 ? (
            <div className="sangam-empty-state mt-4">
              <Users className="mx-auto mb-2" size={24} aria-hidden="true" />
              <p>
                {search
                  ? `No people found for "${search}".`
                  : activeTab === "Suggested"
                    ? "There are no other people to show yet."
                    : `You don't have any ${activeTab.toLowerCase()} yet.`}
              </p>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {visiblePeople.map((person) => (
                <article
                  key={person._id}
                  className="flex min-h-36 flex-col items-center justify-center rounded-card border border-border bg-surface/70 px-4 py-4 text-center transition-colors hover:bg-surface"
                >
                  <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-highlight text-lg font-semibold text-text">
                    <span>{getInitials(person.name)}</span>
                    {person.avatarurl && (
                      <img
                        src={person.avatarurl}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <Link
                    to={`/profile/${person._id}`}
                    className="mt-2 max-w-full truncate text-sm font-medium text-text hover:underline"
                  >
                    {person.name || "Sangam member"}
                  </Link>
                  <div className="mt-2">
                    <Follow
                      authorid={person._id}
                      variant="card"
                      onFollowChange={(isFollowing) => {
                        setFollowingIds((ids) =>
                          isFollowing
                            ? [...new Set([...ids, String(person._id)])]
                            : ids.filter((id) => id !== String(person._id))
                        );
                      }}
                    />
                  </div>
                </article>
              ))}
            </div>
          )}

          {!error && filteredPeople.length > visiblePeople.length && (
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="mx-auto mt-4 block rounded-button px-4 py-2 text-sm font-medium text-text transition-colors hover:bg-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Show more people
            </button>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FindUser;
