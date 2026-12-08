import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SingleFeed from "../components/SingleFeed";
import SangamHero from "../components/SangamHero";
import NotFoundPage from "./NotFoundPage";
import profileIcon from "../assets/profile_icon.svg";

const ThoughtComposer = () => (
  <div className="mx-auto mt-4 w-full max-w-6xl px-3 md:px-5">
    <div className="flex items-center gap-3 rounded-card border border-feed-border bg-surface/80 p-3 shadow-card md:p-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary p-2">
        <img src={profileIcon} alt="" className="h-full w-full" />
      </span>
      <span className="min-w-0 flex-1 truncate text-sm text-muted sm:text-base">
        Share a thought with your campus
      </span>
      <Link
        to="/postThought"
        className="shrink-0 rounded-full bg-highlight px-5 py-2 text-sm font-semibold text-text transition-colors hover:bg-secondary"
      >
        Write
      </Link>
    </div>
  </div>
);

const HomePage = () => {
  const base_url = import.meta.env.VITE_API_BASE;
  const [feeds, setfeeds] = useState([]);
  const [likeStatuses, setLikeStatuses] = useState({});
  const [followStatuses, setFollowStatuses] = useState({});
  const [loading, setloading] = useState(true);
  const [isloggedin, setisloggedin] = useState(false);

  useEffect(() => {
    let active = true;

    const requestJson = async (path) => {
      const res = await fetch(`${base_url}${path}`, {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) {
        throw new Error(`Request failed (${res.status}): ${path}`);
      }
      return res.json();
    };

    const loadHome = async () => {
      try {
        const [userResult, feedResult] = await Promise.allSettled([
          requestJson("/checkUser"),
          requestJson("/loadfeed"),
        ]);

        if (userResult.status === "rejected") {
          console.error(userResult.reason);
          if (active) setisloggedin(false);
          return;
        }

        if (!userResult.value.loggedIn) {
          if (active) setisloggedin(false);
          return;
        }

        if (feedResult.status === "rejected") {
          console.error(feedResult.reason);
          if (active) setisloggedin(true);
          return;
        }

        const loadedFeeds = feedResult.value;
        if (!Array.isArray(loadedFeeds)) {
          throw new Error("Feed response must be an array.");
        }

        const authorIds = [
          ...new Set(loadedFeeds.map((feed) => feed.author?._id).filter(Boolean)),
        ];
        const [likeResults, followResults] = await Promise.all([
          Promise.allSettled(
            loadedFeeds.map(async (feed) => [
              feed._id,
              await requestJson(`/likestatus/${feed._id}`),
            ])
          ),
          Promise.allSettled(
            authorIds.map(async (authorId) => [
              authorId,
              (await requestJson(`/checkfollow/${authorId}`)).isfollow,
            ])
          ),
        ]);

        const loadedLikeStatuses = {};
        likeResults.forEach((result) => {
          if (result.status === "fulfilled") {
            const [postId, status] = result.value;
            loadedLikeStatuses[postId] = status;
          } else {
            console.error(result.reason);
          }
        });

        const loadedFollowStatuses = {};
        followResults.forEach((result) => {
          if (result.status === "fulfilled") {
            const [authorId, status] = result.value;
            loadedFollowStatuses[authorId] = status;
          } else {
            console.error(result.reason);
          }
        });

        if (active) {
          setisloggedin(true);
          setfeeds(loadedFeeds);
          setLikeStatuses(loadedLikeStatuses);
          setFollowStatuses(loadedFollowStatuses);
        }
      } catch (err) {
        console.error(err);
      } finally {
        if (active) {
          setloading(false);
        }
      }
    };

    loadHome();
    return () => {
      active = false;
    };
  }, [base_url]);

  if(loading){
    return(
      <SangamHero/>
    )
  }

  if(!isloggedin){
    return <NotFoundPage/>
  }
  
  if(feeds.length==0){
    return (
    <div className="font-sans w-full min-h-screen flex flex-col">
      <Navbar />
      <ThoughtComposer />
      <div className="flex flex-1 flex-col overflow-y-auto px-3">
        <p className="sangam-empty-state mx-auto my-10 w-full max-w-6xl text-center text-base md:text-lg">
          No posts yet. Share a thought to start the conversation.
        </p>
        <Footer />
      </div>
    </div>
  );
  }
  return (
    <div className="font-sans w-full min-h-screen flex flex-col">
      <Navbar />
      <ThoughtComposer />
      <div className="flex flex-1 flex-col overflow-y-auto">
        <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-start gap-4 px-3 pb-6 pt-4 sm:grid-cols-2 md:gap-5 md:px-5">
          {feeds.map((feed) => (
            <SingleFeed
              key={feed._id}
              postid={feed._id}
              post={feed}
              author={feed.author}
              content={feed.content}
              emotion={feed.emotion}
              confidence={feed.confidence}
              initialLikeStatus={likeStatuses[feed._id]}
              initialFollowStatus={followStatuses[feed.author?._id]}
            />
          ))}
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;
