// all imports

import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ThoughtCard from "../components/ThoughtCard";
import SangamHero from "../components/SangamHero";
import Footer from "../components/Footer";
import NotFoundPage from "./NotFoundPage";
import { Link, useNavigate } from "react-router-dom";
import DeletePost from "../components/DeletePost";
import Like from "../components/Like";

const ProfilePage = () => {
  const base_url = import.meta.env.VITE_API_BASE;
  const [profile, setprofile] = useState([]);
  const [feeds, setfeeds] = useState([]);
  const [loading, setloading] = useState(true);
  const [isloggedin, setisloggedin] = useState(false);
  const [followersdetail, setfollowersdetail] = useState([]);
  const navigate = useNavigate();

  // function to get the profile details of the logged in user

  const getProfile = async () => {
    try {
      //fetch api to call the route getprofile in the backend

      const res = await fetch(`${base_url}/getProfile`, {
        method: "GET",
        credentials: "include",
      });

      //if res is ok then its ok or else raise a error

      if (!res.ok) {
        throw new Error("profile could not be fetched ");
      }

      //save the json response in the varibale data

      const data = await res.json();
      setprofile(data);

      setisloggedin(true);

      // to get the profile feed using fetch api to call the route profilefeed with passing id of the document to identify the logged in user

      const profilefeed = await fetch(`${base_url}/profilefeed/${data._id}`, {
        method: "GET",
        credentials: "include",
      });
      const feeds = await profilefeed.json();
      setfeeds(feeds.posts);

      const countfollowers = await fetch(
        `${base_url}/countfollowers/${data._id}`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      //if res is ok then its ok or else raise a error

      if (!countfollowers.ok) {
        throw new Error("profile could not be fetched ");
      }

      //save the json response in the varibale data

      const followerdata = await countfollowers.json();
      setfollowersdetail(followerdata);
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };

  const followers = () => {
    navigate(`/getfollowers/${profile._id}`);
  };

  const followings = () => {
    navigate(`/getfollowings/${profile._id}`);
  };

  //use effect must be run on each render of the page (every time page refereshes)

  useEffect(() => {
    getProfile();
  }, []);

  //loading spinner mechanism

  if (loading) {
    return <SangamHero />;
  }

  //if the user is not logged in the must be not been shown

  if (!isloggedin) {
    return <NotFoundPage />;
  }

  return (
    <div className="font-sans w-full min-h-screen flex flex-col">
      <Navbar />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-3 pb-6 pt-4 md:px-5">
        <section className="rounded-card border border-feed-border bg-surface/75 p-4 shadow-card md:p-5">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <img
                src={profile.avatarurl}
                alt={`${profile.name || "User"} profile`}
                className="h-20 w-20 shrink-0 rounded-full bg-secondary object-cover md:h-24 md:w-24"
              />
              <div className="min-w-0 flex-1">
                <h1 className="text-xl font-semibold text-text md:text-2xl">
                  {profile.name}
                </h1>
                <p className="text-sm text-muted">@{profile.username}</p>
                <p className="mt-2 break-all text-sm text-text md:text-base">
                  {profile.email}
                </p>
              </div>
              <Link
                to="/editprofile"
                className="rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-text transition-colors hover:brightness-95"
              >
                Edit profile
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={followers}
                className="rounded-button bg-background/85 px-3 py-3 text-center transition-colors hover:bg-highlight"
              >
                <span className="block text-2xl font-semibold text-text">
                  {followersdetail?.followers ?? 0}
                </span>
                <span className="text-sm text-muted">Followers</span>
              </button>
              <button
                type="button"
                onClick={followings}
                className="rounded-button bg-background/85 px-3 py-3 text-center transition-colors hover:bg-highlight"
              >
                <span className="block text-2xl font-semibold text-text">
                  {followersdetail?.following ?? 0}
                </span>
                <span className="text-sm text-muted">Following</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate("/findusers")}
              className="w-full rounded-button bg-primary px-5 py-3 font-semibold text-text transition-colors hover:bg-primary-hover"
            >
              Connect with others
            </button>
          </div>
        </section>

        <section aria-labelledby="profile-posts-heading">
          <h2
            id="profile-posts-heading"
            className="mb-3 text-lg font-semibold text-text md:text-xl"
          >
            All posts
          </h2>
          {feeds.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {feeds.map((feed) => (
                <article
                  key={feed._id}
                  className="min-w-0 rounded-card border border-feed-border bg-surface/25 p-3 shadow-card"
                >
                  <ThoughtCard
                    content={feed.content}
                    id={feed._id}
                    emotion={feed.emotion}
                    confidence={feed.confidence}
                    showLike={false}
                  />
                  <div className="mt-3 flex items-center justify-between">
                    <Like postid={feed._id} />
                    <DeletePost postid={feed._id} />
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="sangam-empty-state">
              You have not shared any thoughts yet.
            </p>
          )}
        </section>
      </main>

      <div className="w-full">
        <Footer />
      </div>
    </div>
  );
};

export default ProfilePage;
