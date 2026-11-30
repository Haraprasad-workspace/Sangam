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
  const [loading, setloading] = useState(true)
  const [isloggedin, setisloggedin] = useState(false);
// route to check the login , whather the user is loggedin or not 
  const checklogin = async () => {
  try {
    const res = await fetch(`${base_url}/checkUser`, {
      method: "GET",
      credentials: "include"
    });
    const data = await res.json();
    setisloggedin(data.loggedIn);
  } catch (err) {
    console.log(err);
    setisloggedin(false);
  }
};
// route to load to load feed for evry user 
  const loadfeed = async () => {
    try {
      const res = await fetch(`${base_url}/loadfeed`, {
        method: "GET",
        credentials: "include",
      });
      const result = await res.json();
      setfeeds(result);
    } catch (err) {
      console.log(err);
    }finally{
      setloading(false);
    }
  };

  useEffect(() => {
    checklogin(); 
    loadfeed();
  }, []);
  // if still loading then show the loading page 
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
            <SingleFeed key={feed._id} postid={feed._id} post={feed} author={feed.author} content={feed.content} emotion={feed.emotion} confidence={feed.confidence}/>
          ))}
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default HomePage;
