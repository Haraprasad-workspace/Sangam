import React from "react";
import ThoughtCard from "./ThoughtCard";
import Like from "./Like";
import Follow from "./Follow";
import { useNavigate } from "react-router";

const SingleFeed = ({
  postid,
  post,
  author,
  content,
  emotion,
  confidence,
  initialLikeStatus,
  initialFollowStatus,
}) => {
  const navigate = useNavigate();
  const openprofile=()=>{
    navigate(`/profile/${author._id}`)
  }
  return (
    <div className="w-full min-w-0 font-sans">
      <div className="flex w-full min-w-0 flex-col border border-feed-border mx-auto bg-surface/10 p-3 md:p-4 rounded-card shadow-card">
        {/* Header */}
        <div className="ml-0 flex flex-row items-center gap-2">
          <div className="img">
            <img src={author.avatarurl} className="w-6 md:w-8 rounded-full" />
          </div>
          <div className="min-w-0" onClick={openprofile}>
            <p className="max-w-36 truncate text-[clamp(0.75rem,1.2vw,0.9rem)] font-bold text-text">
              {author.name}
            </p>
          </div>
          <Follow authorid={author._id} initialStatus={initialFollowStatus} />
          <div className="ml-auto whitespace-nowrap text-[clamp(0.625rem,0.9vw,0.75rem)] text-muted">
            <i>
              {new Date(post.createdAt).toLocaleString("en-IN", {
                timeZone: "Asia/Kolkata",
              })}
            </i>
          </div>
        </div>

        {/* Thought Card */}
        <div className="mt-2 mb-3 w-full min-w-0">
          <ThoughtCard
            content={content}
            id={postid}
            emotion={emotion}
            confidence={confidence}
            initialLikeStatus={initialLikeStatus}
          />
          
        </div>
      </div>
    </div>
  );
};

export default SingleFeed;
